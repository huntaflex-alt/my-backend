const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const authMiddleware = require('../middleware/authMiddleware');

const SECRET_KEY = "your_secret_key";

// 🔐 LOGIN
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, result) => {

    if (err) return res.status(500).json({ message: "Server error" });

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 🔥 REMOVE PASSWORD
    const { password: _, ...safeUser } = user;

    // 🔐 CREATE TOKEN
    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET_KEY,
      { expiresIn: '1d' }
    );

    res.json({
      message: "Login successful",
      token: token,
      user: safeUser
    });

  });
});

// 👤 UPDATE PROFILE (PROTECTED)
router.put('/update-profile', authMiddleware, (req, res) => {

  console.log("BODY:", req.body);
  console.log("USER:", req.user);

  const { full_name, email, phone } = req.body;
  const id = req.user?.id;

  if (!id) {
    console.log("❌ USER ID MISSING");
    return res.status(400).send("User ID missing");
  }

  db.query(
    "UPDATE users SET full_name=?, email=?, phone=? WHERE id=?",
    [full_name, email, phone, id],
    (err, result) => {

      if (err) {
        return res.status(500).send("Error updating profile");
      }

      console.log("✅ UPDATE SUCCESS");
      res.send({ message: "Profile updated" });
    }
  );
});


module.exports = router;