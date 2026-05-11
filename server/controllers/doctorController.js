const db = require('../config/db');

// GET /api/doctors — list approved doctors
exports.getDoctors = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT u.id, u.name, d.specialization, d.experience, d.degree, d.fees, d.room_no
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      WHERE u.status = 'approved'
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/doctors/by-specialization?spec=Cardiologist
exports.getDoctorBySpecialization = async (req, res) => {
  const { spec } = req.query;
  try {
    const [rows] = await db.query(
      `SELECT u.id, u.name, d.specialization, d.fees, d.room_no, d.experience, d.degree
       FROM doctors d JOIN users u ON d.user_id = u.id
       WHERE u.status = 'approved' AND d.specialization = ? LIMIT 1`,
      [spec]
    );
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/doctors/pending — admin sees pending doctors
exports.getPendingDoctors = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT u.id, u.name, u.email, d.specialization, d.experience, d.degree, d.fees, d.room_no
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      WHERE u.status = 'pending'
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/doctors/:id/approve — admin approves doctor
exports.approveDoctor = async (req, res) => {
  try {
    await db.query("UPDATE users SET status='approved' WHERE id=? AND role='doctor'", [req.params.id]);
    res.json({ message: 'Doctor approved' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/doctors/profile — doctor's own profile
exports.getDoctorProfile = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM doctors WHERE user_id = ?', [req.user.id]);
    res.json(rows[0] || {});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/doctors/profile — update doctor profile
exports.updateDoctorProfile = async (req, res) => {
  const { specialization, experience, degree, fees, room_no } = req.body;
  try {
    await db.query(
      'UPDATE doctors SET specialization=?, experience=?, degree=?, fees=?, room_no=? WHERE user_id=?',
      [specialization, experience, degree, fees, room_no, req.user.id]
    );
    res.json({ message: 'Profile updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/doctors/patients — patients assigned to this doctor
exports.getDoctorPatients = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT a.id as appointment_id, a.symptoms, a.status, a.date,
             u.name as patient_name, u.email as patient_email
      FROM appointments a
      JOIN users u ON a.patient_id = u.id
      WHERE a.doctor_id = ?
      ORDER BY a.date DESC
    `, [req.user.id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
