const express = require('express');
const router = express.Router();
const db = require('../config/db');

/* ✅ GET ALL THERAPISTS */
router.get('/', (req, res) => {
  db.query(`
    SELECT 
      MIN(id) as id,
      name,
      GROUP_CONCAT(specialization) AS specialization,
      MAX(experience) as experience,
      MAX(image) as image,
      MAX(phone) as phone   -- ✅ ADD THIS
    FROM therapists
    GROUP BY name
  `, (err, results) => {

    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }

    res.json(results);
  });
});


/* ✅ GET RECOMMENDED THERAPIST */
router.get('/recommendation/:type', (req, res) => {

  const specialization = req.params.type;

  db.query(`
    SELECT 
      MIN(id) as id, 
      name, 
      image, 
      specialization, 
      experience,
      phone   -- ✅ ADD THIS
    FROM therapists
    WHERE specialization LIKE ?
    GROUP BY name
    LIMIT 1
  `, [`%${specialization}%`], (err, result) => {

    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }

    if (!result || result.length === 0) {
      return res.status(404).json({ message: "No recommendation found" });
    }

    res.json({
      recommendation: result[0]
    });

  });

});


/* ✅ GET THERAPIST BY ID */
router.get('/:id', (req, res) => {

  const id = req.params.id;

  db.query(`
    SELECT 
      MIN(id) as id,
      name,
      GROUP_CONCAT(specialization) AS specialization,
      MAX(experience) as experience,
      MAX(image) as image,
      MAX(phone) as phone   -- ✅ ADD THIS
    FROM therapists
    WHERE id = ?
    GROUP BY name
  `, [id], (err, result) => {

    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }

    if (!result || result.length === 0) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(result[0]);
  });

});

module.exports = router;