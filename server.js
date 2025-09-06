// ...existing code...
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

const app = express();


// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();

// Route imports
const authRoutes = require('./src/routes/authRoutes');
const patientRoutes = require('./src/routes/patientRoutes');
const doctorRoutes = require('./src/routes/doctorRoutes');


// Route registrations
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);
const mappingRoutes = require('./src/routes/mappingRoutes');
app.use('/api/mappings', mappingRoutes);

app.get('/', (req, res) => {
  res.send('Healthcare Backend API');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
