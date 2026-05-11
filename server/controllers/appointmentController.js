const db = require('../config/db');

// POST /api/appointments — patient books appointment
exports.createAppointment = async (req, res) => {
  const { symptoms, specialization } = req.body;
  const patient_id = req.user.id;
  try {
    // Match doctor by specialization, fallback to any approved doctor
    let doctorQuery = `SELECT user_id FROM doctors d
      JOIN users u ON d.user_id = u.id
      WHERE u.status = 'approved'`;
    const params = [];
    if (specialization) {
      doctorQuery += ' AND d.specialization = ? LIMIT 1';
      params.push(specialization);
    } else {
      doctorQuery += ' LIMIT 1';
    }
    const [doctors] = await db.query(doctorQuery, params);
    if (!doctors.length) return res.status(400).json({ message: 'No doctors available for this specialization' });

    const doctor_id = doctors[0].user_id;
    await db.query('UPDATE patients SET symptoms=? WHERE user_id=?', [symptoms, patient_id]);
    const [result] = await db.query(
      'INSERT INTO appointments (patient_id, doctor_id, symptoms) VALUES (?, ?, ?)',
      [patient_id, doctor_id, symptoms]
    );
    res.status(201).json({ message: 'Appointment booked', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/appointments — admin: all | patient: own | doctor: assigned
exports.getAppointments = async (req, res) => {
  try {
    let query = `
      SELECT a.id, a.symptoms, a.status, a.date,
             p.name as patient_name, d.name as doctor_name,
             doc.fees, doc.room_no, doc.specialization
      FROM appointments a
      JOIN users p ON a.patient_id = p.id
      JOIN users d ON a.doctor_id = d.id
      LEFT JOIN doctors doc ON a.doctor_id = doc.user_id
    `;
    const params = [];

    if (req.user.role === 'patient') {
      query += ' WHERE a.patient_id = ?';
      params.push(req.user.id);
    } else if (req.user.role === 'doctor') {
      query += ' WHERE a.doctor_id = ?';
      params.push(req.user.id);
    }
    query += ' ORDER BY a.date DESC';

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/appointments/:id — admin/doctor updates status
exports.updateAppointment = async (req, res) => {
  const { status, doctor_id } = req.body;
  const { id } = req.params;
  try {
    if (doctor_id) {
      await db.query('UPDATE appointments SET status=?, doctor_id=? WHERE id=?', [status, doctor_id, id]);
    } else {
      await db.query('UPDATE appointments SET status=? WHERE id=?', [status, id]);
    }
    res.json({ message: 'Appointment updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
