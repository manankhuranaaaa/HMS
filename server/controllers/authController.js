const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const generateToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

exports.register = async (req, res) => {
  const { name, email, password, role, specialization } = req.body;
  try {
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const normalizedRole = role?.toLowerCase() || 'patient';

    if (normalizedRole === 'admin' && email !== 'riyasapra1902@gmail.com') {
      return res.status(403).json({ message: 'You are not authorized to register as Admin.' });
    }
    const initialStatus = normalizedRole === 'doctor' ? 'pending' : 'approved';
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashed, normalizedRole, initialStatus]
    );

    // Auto-create doctor/patient profile row
    if (normalizedRole === 'doctor') {
      await db.query('INSERT INTO doctors (user_id, specialization) VALUES (?, ?)', [result.insertId, specialization || null]);
    } else if (normalizedRole === 'patient') {
      await db.query('INSERT INTO patients (user_id) VALUES (?)', [result.insertId]);
    }

    const user = { id: result.insertId, name, email, role: normalizedRole };
    res.status(201).json({ token: generateToken(user), user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    if (user.role === 'admin' && user.email !== 'riyasapra1902@gmail.com') {
      return res.status(403).json({ message: 'You are not authorized as Admin. You can login as Patient or Doctor.' });
    }

    const { password: _, ...safeUser } = user;
    res.json({ token: generateToken(safeUser), user: safeUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
