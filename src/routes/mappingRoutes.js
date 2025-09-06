const express = require('express');
const router = express.Router();
const mappingController = require('../controllers/mappingController');
const authMiddleware = require('../middleware/authMiddleware');

// Assign a doctor to a patient
router.post('/', authMiddleware(), mappingController.assignDoctor);
// Get all mappings
router.get('/', authMiddleware(), mappingController.getMappings);
// Get all doctors assigned to a specific patient
router.get('/:patientId', authMiddleware(), mappingController.getDoctorsForPatient);
// Remove a doctor from a patient
router.delete('/:id', authMiddleware(), mappingController.removeMapping);

module.exports = router;
