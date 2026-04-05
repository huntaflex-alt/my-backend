const express = require('express');
const router = express.Router();
const db = require('../config/db');

/* BOOK SESSION */
router.post('/book', (req, res) => {
  const { userId, therapistId, date, time } = req.body;

  const sql = `
    INSERT INTO appointments 
    (user_id, therapist_id, appointment_date, appointment_time)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [userId, therapistId, date, time], (err) => {
    if (err) return res.status(500).send("Error booking");
    res.json({ message: "Booking successful" });
  });
});

/* GET BOOKINGS */
router.get('/my-bookings/:userId', (req, res) => {
  const sql = `
    SELECT a.*, t.name, t.image 
    FROM appointments a
    JOIN therapists t ON a.therapist_id = t.id
    WHERE a.user_id = ?
  `;

  db.query(sql, [req.params.userId], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});
/* 🔄 RESCHEDULE BOOKING */
router.put('/booking/:id', (req, res) => {

  const { date, time } = req.body;

  const sql = `
    UPDATE appointments
    SET appointment_date = ?, appointment_time = ?
    WHERE id = ?
  `;

  db.query(sql, [date, time, req.params.id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error updating booking");
    }

    res.json({ message: "Booking updated" });
  });

});

/* CANCEL */
router.delete('/booking/:id', (req, res) => {
  db.query("DELETE FROM appointments WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).send("Error deleting booking");
    res.json({ message: "Booking cancelled" });
  });
});

module.exports = router;