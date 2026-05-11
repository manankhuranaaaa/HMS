const router = require('express').Router();
const { createAppointment, getAppointments, updateAppointment } = require('../controllers/appointmentController');
const { auth, requireRole } = require('../middleware/auth');

router.post('/', auth, requireRole('patient'), createAppointment);
router.get('/', auth, getAppointments);
router.put('/:id', auth, requireRole('admin', 'doctor'), updateAppointment);

module.exports = router;
