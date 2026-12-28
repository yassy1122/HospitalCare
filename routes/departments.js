const express = require('express');
const pool = require('../database/db');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT departments.id, departments.name, COUNT(doctors.id) AS doctor_count FROM departments LEFT JOIN doctors ON doctors.department_id = departments.id GROUP BY departments.id, departments.name ORDER BY departments.id');
    res.status(200).json(result.rows);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const name = req.body.name;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const result = await pool.query('INSERT INTO departments (name) VALUES ($1) RETURNING *', [name]);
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

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    const result = await pool.query('UPDATE departments SET name = $1 WHERE id = $2 RETURNING *', [name, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Department not found' });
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
    const result = await pool.query('DELETE FROM departments WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Department not found' });
    }
    res.status(200).json({ message: 'Department deleted successfully' });
  } catch (err) {
    console.log(err.message);
    if (err.code === '23503') {
      return res.status(400).json({ error: 'Cannot delete: doctors exist in this department' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;