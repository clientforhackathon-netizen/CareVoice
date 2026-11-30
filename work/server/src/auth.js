const jwt = require('jsonwebtoken');

function requireStaff(req, res, next) {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return res.status(401).json({ error: 'Staff sign-in required.' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { issuer: 'carevoice-api' });
    if (payload.role !== 'staff') return res.status(403).json({ error: 'Staff access required.' });
    req.staff = { id: payload.sub, username: payload.username, displayName: payload.displayName };
    next();
  } catch {
    return res.status(401).json({ error: 'Your session is invalid or expired. Sign in again.' });
  }
}

module.exports = { requireStaff };
