require('dotenv').config();
const express = require('express');
const app = express();
const patientsRoutes = require('../routes/patients');
const doctorsRoutes = require('../routes/doctors');
const appointmentsRoutes = require('../routes/appointments');
const departmentsRoutes = require('../routes/departments');

app.use(express.json());
app.use(express.static('public'));
app.use('/patients', patientsRoutes);
app.use('/doctors', doctorsRoutes);
app.use('/appointments', appointmentsRoutes);
app.use('/departments', departmentsRoutes);

app.get('/test', (req, res) => {
  res.send('Server is running');
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

app.listen(3000, () => {
  console.log('Server started');
});