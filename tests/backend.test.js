const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');

test('Docker Compose defines frontend, API, and persistent PostgreSQL services', () => {
  const compose = read('docker-compose.yml');
  assert.match(compose, /^  carevoice:/m);
  assert.match(compose, /^  api:/m);
  assert.match(compose, /^  db:/m);
  assert.match(compose, /carevoice_db_data:/);
  assert.match(compose, /JWT_SECRET/);
});

test('Nginx proxies API requests to the backend service', () => {
  assert.match(read('nginx.conf'), /location \/api\//);
  assert.match(read('nginx.conf'), /proxy_pass http:\/\/api:3000\/api\//);
});

test('backend includes staff auth, protected appointment routes, and demo patient lookup', () => {
  const api = read('server/src/index.js');
  assert.match(api, /bcrypt\.hash\(process\.env\.ADMIN_PASSWORD, 12\)/);
  assert.match(api, /app\.post\('\/api\/auth\/login'/);
  assert.match(api, /app\.get\('\/api\/appointments', requireStaff/);
  assert.match(api, /app\.post\('\/api\/appointments\/bulk', requireStaff/);
  assert.match(api, /app\.post\('\/api\/patient\/appointments'/);
  assert.match(api, /phone matching is for fictional-data demonstration only/i);
});


test('frontend uses API for staff login, appointment import, patient lookup and follow-up', () => {
  const app = read('app.js');
  const html = read('index.html');
  assert.match(app, /\/auth\/login/);
  assert.match(app, /\/appointments\/bulk/);
  assert.match(app, /\/patient\/appointments/);
  assert.match(app, /\/followup/);
  assert.match(html, /id="staffLoginForm"/);
});

test('API can persist fictional demo alarm status changes', () => {
  const api = read('server/src/index.js');
  assert.match(api, /\/api\/appointments\/:id\/status/);
  assert.match(api, /'ringing', 'acknowledged', 'missed'/);
});
