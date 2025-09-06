const Mapping = require('../models/Mapping');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

// Assign a doctor to a patient
exports.assignDoctor = async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;
    if (!patientId || !doctorId) {
      return res.status(400).json({ message: 'Patient ID and Doctor ID are required.' });
    }
    // Check if patient and doctor exist
    const patient = await Patient.findById(patientId);
    const doctor = await Doctor.findById(doctorId);
    if (!patient || !doctor) {
      return res.status(404).json({ message: 'Patient or Doctor not found.' });
    }
    // Prevent duplicate mapping
    const existing = await Mapping.findOne({ patient: patientId, doctor: doctorId });
    if (existing) {
      return res.status(400).json({ message: 'Mapping already exists.' });
    }
    const mapping = new Mapping({ patient: patientId, doctor: doctorId });
    await mapping.save();
    res.status(201).json(mapping);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get all mappings
exports.getMappings = async (req, res) => {
  try {
    const mappings = await Mapping.find().populate('patient doctor');
    res.json(mappings);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Get all doctors assigned to a specific patient
exports.getDoctorsForPatient = async (req, res) => {
  try {
    const { patientId } = req.params;
    const mappings = await Mapping.find({ patient: patientId }).populate('doctor');
    res.json(mappings);
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Remove a doctor from a patient
exports.removeMapping = async (req, res) => {
  try {
    const { id } = req.params;
    const mapping = await Mapping.findByIdAndDelete(id);
    if (!mapping) {
      return res.status(404).json({ message: 'Mapping not found.' });
    }
    res.json({ message: 'Mapping deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};
