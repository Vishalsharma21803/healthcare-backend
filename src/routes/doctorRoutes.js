const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const authMiddleware = require('../middleware/authMiddleware');

// Only authenticated users can add, update, or delete doctors
router.post('/', authMiddleware(['admin', 'doctor']), doctorController.addDoctor);
router.get('/', authMiddleware(), doctorController.getDoctors);
router.get('/:id', authMiddleware(), doctorController.getDoctorById);
router.put('/:id', authMiddleware(['admin', 'doctor']), doctorController.updateDoctor);
router.delete('/:id', authMiddleware(['admin']), doctorController.deleteDoctor);

module.exports = router;
