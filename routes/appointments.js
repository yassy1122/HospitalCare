const express = require('express');
const pool = require('../database/db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT appointments.id, appointments.appointment_date, appointments.reason, appointments.status, patients.name AS patient_name, doctors.name AS doctor_name FROM appointments JOIN patients ON appointments.patient_id = patients.id JOIN doctors ON appointments.doctor_id = doctors.id ORDER BY appointments.id');
    res.status(200).json(result.rows);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query('SELECT * FROM appointments WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const patient_id = req.body.patient_id;
    const doctor_id = req.body.doctor_id;
    const appointment_date = req.body.appointment_date;
    const reason = req.body.reason;
    let status = req.body.status;

    if (!patient_id || !doctor_id || !appointment_date) {
      return res.status(400).json({ error: 'Patient, doctor and date are required' });
    }

    if (!status) {
      status = 'Pending';
    }

    const result = await pool.query(
      'INSERT INTO appointments (patient_id, doctor_id, appointment_date, reason, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [patient_id, doctor_id, appointment_date, reason, status]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const id = req.params.id;
    const status = req.body.status;

    if (status !== 'Pending' && status !== 'Completed') {
      return res.status(400).json({ error: 'Status must be Pending or Completed' });
    }

    const result = await pool.query(
      'UPDATE appointments SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const patient_id = req.body.patient_id;
    const doctor_id = req.body.doctor_id;
    const appointment_date = req.body.appointment_date;
    const reason = req.body.reason;
    const status = req.body.status;

    if (!patient_id || !doctor_id || !appointment_date || !status) {
      return res.status(400).json({ error: 'Patient, doctor, date and status are required' });
    }

    const result = await pool.query(
      'UPDATE appointments SET patient_id = $1, doctor_id = $2, appointment_date = $3, reason = $4, status = $5 WHERE id = $6 RETURNING *',
      [patient_id, doctor_id, appointment_date, reason, status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query('DELETE FROM appointments WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.status(200).json({ message: 'Appointment deleted successfully' });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;