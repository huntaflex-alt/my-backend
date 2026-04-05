const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const db = require('./config/db');

const faqRoutes = require('./routes/faqRoutes');
const therapistRoutes = require('./routes/therapistRoutes');
const expertiseRoutes = require('./routes/expertiseRoutes');
const assessmentRoutes = require('./routes/assessmentRoutes');
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

/* ✅ MIDDLEWARE */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ✅ ROUTES */
app.use('/api/therapists', therapistRoutes);
app.use('/api/faqs', faqRoutes);
app.use('/api/expertise', expertiseRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/', authRoutes);
app.use('/', bookingRoutes);

/* SECRET */
const SECRET = "counseling_secret";

/* REGISTER */
app.post('/register', async (req, res) => {
  const { full_name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)",
    [full_name, email, hashedPassword],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "User Registered Successfully" });
    }
  );
});

/* LOGIN */
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (results.length === 0) return res.status(401).send("User not found");

    const user = results[0];
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) return res.status(401).send("Wrong password");

    const token = jwt.sign({ id: user.id }, SECRET);
    res.json({ token });
  });
});

/* START SERVER */
app.listen(3000, () => {
  console.log("✅ Server running on port 3000");
});