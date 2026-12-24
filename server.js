require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

const { PORT = 3000, SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD_HASH } = process.env;
if (!SESSION_SECRET) {
  console.error('SESSION_SECRET belum diisi. Salin .env.example menjadi .env lalu lengkapi.');
  process.exit(1);
}

// Pengganti koneksi.php
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'walisiaga_db',
});

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 2 * 60 * 60 * 1000 },
}));
app.use('/assets', express.static(path.join(__dirname, 'public/assets')));

const page = (req, res) => res.sendFile(path.join(__dirname, 'views/index.html'));
const onlyRole = role => (req, res, next) => (req.session.role === role ? next() : res.redirect('/login'));
const wrap = fn => (req, res, next) => fn(req, res).catch(next);

function startSession(req, res, data, redirect, message) {
  req.session.regenerate(err => {
    if (err) return res.status(500).json({ message: 'Gagal membuat sesi.' });
    Object.assign(req.session, data);
    res.json({ message, redirect });
  });
}

// Halaman
app.get('/', (req, res) => res.redirect('/login'));
app.get('/login', page);
app.get('/dashboard', onlyRole('mahasiswa'), page);
app.get('/admin', onlyRole('admin'), page);
app.get('/logout', (req, res) => req.session.destroy(() => res.redirect('/login')));

// Login mahasiswa (pengganti proses_login.php)
app.post('/api/login', wrap(async (req, res) => {
  const identifier = String(req.body.identifier || '').trim();
  const password = String(req.body.password || '');
  const [rows] = await db.execute(
    'SELECT * FROM mahasiswa WHERE nim = ? OR email = ? OR no_whatsapp = ?',
    [identifier, identifier, identifier]
  );
  const user = rows.length === 1 ? rows[0] : null;
  const stored = user?.password_hash || '';
  const isHash = stored.startsWith('$2');
  const valid = user && (isHash ? await bcrypt.compare(password, stored) : password !== '' && password === stored);
  if (!valid) return res.status(401).json({ message: 'Akun atau kata sandi salah.' });

  // Kata sandi lama yang masih teks biasa langsung diubah menjadi hash
  if (!isHash) {
    await db.execute('UPDATE mahasiswa SET password_hash = ? WHERE nim = ?', [await bcrypt.hash(password, 12), user.nim]);
  }
  startSession(req, res, { role: 'mahasiswa', nim: user.nim }, '/dashboard', 'Login Mahasiswa Berhasil!');
}));

app.post('/api/register', wrap(async (req, res) => {
  const fields = ['nama', 'nim', 'no_whatsapp', 'fakultas', 'prodi', 'email', 'password'];
  const data = fields.map(f => String(req.body[f] || '').trim());
  if (data.some(v => !v) || data[6].length < 6) {
    return res.status(400).json({ message: 'Lengkapi semua data (kata sandi minimal 6 karakter).' });
  }
  data[6] = await bcrypt.hash(data[6], 12);
  try {
    await db.execute(
      'INSERT INTO mahasiswa (nama, nim, no_whatsapp, fakultas, prodi, email, password_hash) VALUES (?, ?, ?, ?, ?, ?, ?)',
      data
    );
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'NIM, email, atau nomor sudah terdaftar.' });
    throw err;
  }
  res.status(201).json({ message: 'Akun berhasil dibuat. Silakan masuk.' });
}));

app.post('/api/admin/login', wrap(async (req, res) => {
  const { email = '', password = '' } = req.body;
  const valid = ADMIN_EMAIL && ADMIN_PASSWORD_HASH && email === ADMIN_EMAIL
    && await bcrypt.compare(String(password), ADMIN_PASSWORD_HASH);
  if (!valid) return res.status(401).json({ message: 'Email atau kode otorisasi salah.' });
  startSession(req, res, { role: 'admin' }, '/admin', 'Login Admin Satgas Berhasil!');
}));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server atau database bermasalah.' });
});

app.listen(PORT, () => console.log(`WaliSiaga berjalan di http://localhost:${PORT}`));
