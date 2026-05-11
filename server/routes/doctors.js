const router = require('express').Router();
const { getDoctors, getDoctorProfile, updateDoctorProfile, getDoctorPatients, getPendingDoctors, approveDoctor, getDoctorBySpecialization } = require('../controllers/doctorController');
const { auth, requireRole } = require('../middleware/auth');

router.get('/', getDoctors);
router.get('/pending', auth, requireRole('admin'), getPendingDoctors);
router.get('/by-specialization', getDoctorBySpecialization);
router.put('/:id/approve', auth, requireRole('admin'), approveDoctor);
router.get('/profile', auth, requireRole('doctor'), getDoctorProfile);
router.put('/profile', auth, requireRole('doctor'), updateDoctorProfile);
router.get('/patients', auth, requireRole('doctor'), getDoctorPatients);

module.exports = router;
