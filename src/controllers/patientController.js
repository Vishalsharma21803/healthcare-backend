const Patient = require('../models/Patient');

// Add a new patient
exports.addPatient = async (req, res) => {
  try {
    const { name, age, gender } = req.body;
    if (!name || !age || !gender) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    const patient = new Patient({ name, age, gender, createdBy: req.user.userId });
    await patient.save();
    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get all patients created by the authenticated user
exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.find({ createdBy: req.user.userId });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get details of a specific patient
exports.getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Update patient details
exports.updatePatient = async (req, res) => {
  try {
    const { name, age, gender } = req.body;
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { name, age, gender },
      { new: true }
    );
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Delete a patient record
exports.deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found.' });
    }
    res.json({ message: 'Patient deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};
