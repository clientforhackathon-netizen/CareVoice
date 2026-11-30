const express = require('express');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const { pool } = require('./db');
const { requireStaff } = require('./auth');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const LANGUAGES = new Set(['en-IN', 'ta-IN', 'hi-IN', 'te-IN', 'kn-IN', 'ml-IN', 'bn-IN', 'mr-IN']);

for (const key of ['PGHOST', 'PGDATABASE', 'PGUSER', 'PGPASSWORD', 'JWT_SECRET', 'ADMIN_USERNAME', 'ADMIN_PASSWORD']) {
  if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);
}
if (process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters.');
if (process.env.ADMIN_PASSWORD.length < 8) throw new Error('ADMIN_PASSWORD must contain at least 8 characters.');

app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-site' } }));
app.use(express.json({ limit: '1mb' }));
app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false }));

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
const digits = (value) => String(value || '').replace(/\D/g, '');

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME.trim();
  const result = await pool.query('SELECT id FROM staff_users WHERE username = $1', [username]);
  if (result.rowCount) return;
  const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
  await pool.query(
    'INSERT INTO staff_users (username, password_hash, display_name) VALUES ($1, $2, $3)',
    [username, hash, process.env.ADMIN_DISPLAY_NAME || 'CareVoice Demo Admin']
  );
  console.log(`Seeded demo staff account: ${username}`);
}

app.get('/api/health', asyncRoute(async (_req, res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok', service: 'carevoice-api', database: 'connected' });
}));

app.post('/api/auth/login', asyncRoute(async (req, res) => {
  const username = String(req.body.username || '').trim();
  const password = String(req.body.password || '');
  if (!username || !password || username.length > 80 || password.length > 200) {
    return res.status(400).json({ error: 'Enter your staff username and password.' });
  }
  const result = await pool.query(
    'SELECT id, username, password_hash, display_name FROM staff_users WHERE username = $1', [username]
  );
  const staff = result.rows[0];
  const valid = staff ? await bcrypt.compare(password, staff.password_hash) : false;
  if (!valid) return res.status(401).json({ error: 'Incorrect username or password.' });
  const token = jwt.sign(
    { role: 'staff', username: staff.username, displayName: staff.display_name },
    process.env.JWT_SECRET,
    { subject: String(staff.id), issuer: 'carevoice-api', expiresIn: '8h' }
  );
  res.json({ token, expiresIn: 28800, staff: { id: staff.id, username: staff.username, displayName: staff.display_name } });
}));

app.get('/api/auth/me', requireStaff, (req, res) => res.json({ staff: req.staff }));

app.get('/api/appointments', requireStaff, asyncRoute(async (req, res) => {
  const status = String(req.query.status || '');
  const allowed = new Set(['scheduled', 'ringing', 'acknowledged', 'missed', 'contacted']);
  const params = [];
  let where = '';
  if (status) {
    if (!allowed.has(status)) return res.status(400).json({ error: 'Unknown appointment status.' });
    params.push(status);
    where = 'WHERE status = $1';
  }
  const result = await pool.query(`SELECT * FROM appointments ${where} ORDER BY appointment_at ASC LIMIT 1000`, params);
  res.json({ appointments: result.rows });
}));

app.post('/api/appointments', requireStaff, asyncRoute(async (req,res)=>{
 const row=req.body||{}, name=String(row.name||'').trim(), age=Number(row.age), language=String(row.language||'en-IN'), phone=digits(row.phone), date=String(row.date||''), time=String(row.time||''), bring=String(row.bring||'').trim(), when=new Date(`${date}T${time}:00`);
 if(!name||name.length>120||!Number.isInteger(age)||age<0||age>120||!LANGUAGES.has(language)||phone.length<10||phone.length>15||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||Number.isNaN(when.getTime())||bring.length>500) return res.status(400).json({error:'Check name, age, supported language, phone, date, time and bring fields.'});
 const result=await pool.query(`INSERT INTO appointments (patient_name,age,language,phone,appointment_at,bring_items,created_by) VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (phone,patient_name,appointment_at) DO NOTHING RETURNING *`,[name,age,language,phone,when.toISOString(),bring,req.staff.id]);
 if(!result.rowCount)return res.status(409).json({error:'This appointment already exists.'}); res.status(201).json({appointment:result.rows[0]});
}));

app.post('/api/appointments/bulk', requireStaff, asyncRoute(async (req, res) => {
  const rows = req.body.appointments;
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 500) {
    return res.status(400).json({ error: 'Provide between 1 and 500 appointment rows.' });
  }
  const invalid = [];
  const validRows = [];
  rows.forEach((row, index) => {
    const name = String(row.name || '').trim();
    const age = Number(row.age);
    const language = String(row.language || 'en-IN');
    const phone = digits(row.phone);
    const date = String(row.date || '');
    const time = String(row.time || '');
    const when = new Date(`${date}T${time}:00`);
    const bring = String(row.bring || '').trim();
    if (!name || name.length > 120 || !Number.isInteger(age) || age < 0 || age > 120 || !LANGUAGES.has(language) || phone.length < 10 || phone.length > 15 || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) || Number.isNaN(when.getTime()) || bring.length > 500) {
      invalid.push({ row: index + 1, reason: 'Check name, age, supported language, 10–15 digit phone, date, time and bring fields.' });
      return;
    }
    validRows.push({ name, age, language, phone, when: when.toISOString(), bring });
  });
  if (!validRows.length) return res.status(400).json({ error: 'No valid appointment rows were supplied.', invalid });

  const client = await pool.connect();
  let inserted = 0;
  let duplicates = 0;
  try {
    await client.query('BEGIN');
    for (const row of validRows) {
      const result = await client.query(
        `INSERT INTO appointments (patient_name, age, language, phone, appointment_at, bring_items, created_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (phone, patient_name, appointment_at) DO NOTHING RETURNING id`,
        [row.name, row.age, row.language, row.phone, row.when, row.bring, req.staff.id]
      );
      if (result.rowCount) inserted += 1; else duplicates += 1;
    }
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally { client.release(); }
  res.status(201).json({ inserted, duplicates, invalid });
}));

// Demo patient lookup: phone-number matching is intentionally not represented as secure identity verification.
app.post('/api/patient/appointments', asyncRoute(async (req, res) => {
  const phone = digits(req.body.phone);
  if (phone.length < 10 || phone.length > 15) return res.status(400).json({ error: 'Enter a valid phone number.' });
  const result = await pool.query(
    `SELECT id, patient_name, age, language, appointment_at, bring_items, status, acknowledged_at, missed_at
     FROM appointments WHERE phone = $1 ORDER BY appointment_at ASC LIMIT 100`, [phone]
  );
  res.json({ appointments: result.rows, demoLookup: true, notice: 'Phone matching is for fictional-data demonstration only, not secure patient authentication.' });
  }));
  
app.patch('/api/appointments/:id/status', requireStaff, asyncRoute(async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  const allowedStatuses = new Set(['ringing', 'acknowledged', 'missed']);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid appointment ID.' });
  }

  if (!allowedStatuses.has(status)) {
    return res.status(400).json({ error: 'Invalid alarm status.' });
  }

  const result = await pool.query(
    `UPDATE appointments
     SET status = $1,
         alarm_started_at = CASE WHEN $1 = 'ringing' THEN COALESCE(alarm_started_at, NOW()) ELSE alarm_started_at END,
         acknowledged_at = CASE WHEN $1 = 'acknowledged' THEN NOW() ELSE acknowledged_at END,
         missed_at = CASE WHEN $1 = 'missed' THEN NOW() ELSE missed_at END,
         updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [status, id]
  );

  if (!result.rowCount) {
    return res.status(404).json({ error: 'Appointment not found.' });
  }

  res.json({ appointment: result.rows[0] });
}));

app.patch('/api/appointments/:id/followup', requireStaff, asyncRoute(async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid appointment id.' });
  }

  const result = await pool.query(
    `UPDATE appointments
     SET status = 'contacted',
         followup_completed_at = NOW(),
         updated_at = NOW()
     WHERE id = $1 AND status = 'missed'
     RETURNING id, status, followup_completed_at`,
    [id]
  );

  if (!result.rowCount) {
    return res.status(404).json({ error: 'Missed appointment not found or follow-up already completed.' });
  }

  res.json({ appointment: result.rows[0] });
}));

app.use((req, res) => res.status(404).json({ error: 'API route not found.' }));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: 'Unexpected server error.' });
});

async function start() {
  await pool.query('SELECT 1');
  await seedAdmin();
  app.listen(PORT, '0.0.0.0', () => console.log(`CareVoice API listening on ${PORT}`));
}

if (require.main === module) {
  start().catch((error) => { console.error('CareVoice API startup failed:', error); process.exit(1); });
}

module.exports = { app, digits };
