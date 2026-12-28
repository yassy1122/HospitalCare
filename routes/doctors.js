const express = require('express');
const pool = require('../database/db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT doctors.id, doctors.name, doctors.phone, departments.name AS department_name FROM doctors LEFT JOIN departments ON doctors.department_id = departments.id ORDER BY doctors.id');
    res.status(200).json(result.rows);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query('SELECT * FROM doctors WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const name = req.body.name;
    const phone = req.body.phone;
    const department_id = req.body.department_id;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const result = await pool.query(
      'INSERT INTO doctors (name, phone, department_id) VALUES ($1, $2, $3) RETURNING *',
      [name, phone, department_id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const name = req.body.name;
    const phone = req.body.phone;
    const department_id = req.body.department_id;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const result = await pool.query(
      'UPDATE doctors SET name = $1, phone = $2, department_id = $3 WHERE id = $4 RETURNING *',
      [name, phone, department_id, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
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
    const result = await pool.query('DELETE FROM doctors WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Doctor not found' });
    }
    res.status(200).json({ message: 'Doctor deleted successfully' });
  } catch (err) {
    console.log(err.message);
    if (err.code === '23503') {
      return res.status(400).json({ error: 'Cannot delete: appointments exist for this doctor' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;