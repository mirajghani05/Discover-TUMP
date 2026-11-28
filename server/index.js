require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const crypto = require('node:crypto');
const path = require('node:path');

const seedData = require(path.join(__dirname, 'seed-data.json'));
const RESOURCES = ['villages', 'listings', 'articles', 'photos', 'mapPoints', 'stats', 'culture', 'timeline', 'submissions'];
const ROLES = ['super-admin', 'editor', 'community-contributor'];

const PORT = Number(process.env.PORT || 4000);
const ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'production') {
  throw new Error('[auth] JWT_SECRET must be set in production');
}
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(48).toString('hex');
let useMongo = Boolean(process.env.MONGODB_URI);

if (!process.env.JWT_SECRET) console.warn('[auth] JWT_SECRET is not set — using a temporary development secret. Tokens will expire on restart.');
if (!useMongo) console.warn('[data] MONGODB_URI is not set — using in-memory storage seeded from server/seed-data.json.');

const app = express();
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: ORIGIN.split(',').map((item) => item.trim()) }));
app.use(express.json({ limit: '256kb' }));

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many sign-in attempts. Try again later.' } });
const writeLimiter = rateLimit({ windowMs: 60 * 1000, max: 60, standardHeaders: true, legacyHeaders: false });

// ---------- Accounts: passwords are never stored in the frontend or source code ----------
async function buildAccounts() {
  const definitions = [
    { email: process.env.SUPER_ADMIN_EMAIL || 'admin@discovertump.local', hash: process.env.SUPER_ADMIN_PASSWORD_HASH, role: 'super-admin' },
    { email: process.env.EDITOR_EMAIL || 'editor@discovertump.local', hash: process.env.EDITOR_PASSWORD_HASH, role: 'editor' },
    { email: process.env.CONTRIBUTOR_EMAIL || 'contributor@discovertump.local', hash: process.env.CONTRIBUTOR_PASSWORD_HASH, role: 'community-contributor' },
  ];
  return Promise.all(definitions.map(async (account) => {
    let hash = account.hash;
    if (!hash) {
      const temporary = crypto.randomBytes(12).toString('base64url');
      hash = await bcrypt.hash(temporary, 10);
      console.warn(`[auth] Temporary password for ${account.email}: ${temporary} (set a PASSWORD_HASH environment variable to replace)`);
    }
    return { ...account, hash };
  }));
}
let accounts = [];

// ---------- Storage: MongoDB when configured, otherwise seeded in-memory ----------
const memory = Object.fromEntries(RESOURCES.map((resource) => [resource, structuredClone(seedData[resource] || [])]));
const models = Object.fromEntries(RESOURCES.map((resource) => {
  const schema = new mongoose.Schema({}, { strict: false, timestamps: true });
  return [resource, mongoose.models[resource] || mongoose.model(resource, schema, `dt_${resource}`)];
}));

async function list(resource) {
  return useMongo ? models[resource].find({}).lean() : memory[resource];
}
async function save(resource, item) {
  if (useMongo) {
    await models[resource].updateOne({ id: item.id }, { $set: item }, { upsert: true });
  } else {
    const index = memory[resource].findIndex((entry) => entry.id === item.id);
    if (index >= 0) memory[resource][index] = item;
    else memory[resource].unshift(item);
  }
}
async function remove(resource, id) {
  if (useMongo) await models[resource].deleteOne({ id });
  else memory[resource] = memory[resource].filter((entry) => entry.id !== id);
}
async function getOne(resource, id) {
  return useMongo ? models[resource].findOne({ id }).lean() : memory[resource].find((entry) => entry.id === id);
}

async function seedMongo() {
  for (const resource of RESOURCES) {
    const count = await models[resource].countDocuments();
    if (count === 0 && seedData[resource]?.length) {
      await models[resource].insertMany(structuredClone(seedData[resource]));
      console.log(`[data] Seeded ${resource}: ${seedData[resource].length} records`);
    }
  }
}

// ---------- Middleware ----------
function authenticate(allowedRoles) {
  return (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      if (!ROLES.includes(payload.role)) return res.status(403).json({ message: 'Unknown role' });
      if (allowedRoles && !allowedRoles.includes(payload.role)) return res.status(403).json({ message: 'Insufficient permissions' });
      req.user = payload;
      next();
    } catch {
      return res.status(401).json({ message: 'Authentication required' });
    }
  };
}

const isRecord = (value) => value && typeof value === 'object' && !Array.isArray(value);
const validId = (value) => typeof value === 'string' && /^[A-Za-z0-9_-]{1,120}$/.test(value);

// ---------- Routes ----------
app.get('/api/health', (_req, res) => res.json({ ok: true, storage: useMongo ? 'mongodb' : 'memory', timestamp: new Date().toISOString() }));

app.post('/api/auth/login', loginLimiter, async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') return res.status(400).json({ message: 'Email and password are required' });
  const account = accounts.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!account || !(await bcrypt.compare(password, account.hash))) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ sub: account.email, email: account.email, role: account.role }, JWT_SECRET, { expiresIn: '12h' });
  return res.json({ token, email: account.email, role: account.role });
});

function skipPublicSubmissions(req, _res, next) {
  if (req.params.resource === 'submissions') return next('route');
  next();
}

app.get('/api/:resource', skipPublicSubmissions, async (req, res, next) => {
  if (!RESOURCES.includes(req.params.resource)) return res.status(404).json({ message: 'Unknown collection' });
  try { res.json(await list(req.params.resource)); } catch (error) { next(error); }
});

app.get('/api/submissions', authenticate(ROLES), async (_req, res, next) => {
  try { res.json(await list('submissions')); } catch (error) { next(error); }
});

app.post('/api/:resource', skipPublicSubmissions, writeLimiter, authenticate(['super-admin', 'editor']), async (req, res, next) => {
  const { resource } = req.params;
  if (!RESOURCES.includes(resource) || resource === 'submissions') return res.status(404).json({ message: 'Unknown collection' });
  if (!isRecord(req.body) || !validId(req.body.id)) return res.status(400).json({ message: 'A record with a valid string id is required' });
  try {
    await save(resource, req.body);
    res.status(201).json({ ok: true, id: req.body.id });
  } catch (error) { next(error); }
});

app.delete('/api/:resource/:id', writeLimiter, authenticate(['super-admin']), async (req, res, next) => {
  const { resource, id } = req.params;
  if (!RESOURCES.includes(resource) || resource === 'submissions') return res.status(404).json({ message: 'Unknown collection' });
  if (!validId(id)) return res.status(400).json({ message: 'Invalid id' });
  try {
    await remove(resource, id);
    res.json({ ok: true });
  } catch (error) { next(error); }
});

app.post('/api/submissions', writeLimiter, async (req, res, next) => {
  const { type, name, contact, message, location } = req.body || {};
  if (![type, name, contact, message].every((value) => typeof value === 'string' && value.trim().length > 1)) {
    return res.status(400).json({ message: 'type, name, contact and message are required' });
  }
  const item = {
    id: `sub-${crypto.randomUUID()}`,
    type: type.slice(0, 120), name: name.slice(0, 200), contact: contact.slice(0, 200),
    message: message.slice(0, 8000), location: typeof location === 'string' ? location.slice(0, 200) : '',
    createdAt: new Date().toISOString(), status: 'pending',
  };
  try { await save('submissions', item); res.status(201).json({ ok: true, id: item.id }); }
  catch (error) { next(error); }
});

app.patch('/api/submissions/:id', writeLimiter, authenticate(ROLES), async (req, res, next) => {
  const { id } = req.params;
  const status = req.body?.status;
  if (!validId(id) || !['pending', 'approved', 'rejected'].includes(status)) return res.status(400).json({ message: 'Invalid submission update' });
  try {
    const item = await getOne('submissions', id);
    if (!item) return res.status(404).json({ message: 'Submission not found' });
    await save('submissions', { ...item, status });
    res.json({ ok: true });
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  if (error?.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON body' });
  }
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});

async function start() {
  accounts = await buildAccounts();
  if (useMongo) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
      console.log('[data] Connected to MongoDB');
      await seedMongo();
    } catch (error) {
      console.error('[data] MongoDB connection failed; falling back to in-memory storage:', error.message);
      useMongo = false;
    }
  }
  const server = app.listen(PORT, () => console.log(`[api] Discover Tump API listening on http://localhost:${PORT} (CORS: ${ORIGIN})`));
  server.on('error', (error) => {
    console.error('[api] Failed to listen:', error);
    process.exit(1);
  });
}

start().catch((error) => {
  console.error('[api] Startup failed:', error);
  process.exit(1);
});
