const jwt = require('jsonwebtoken');

const SECRET_KEY = "your_secret_key";

module.exports = (req, res, next) => {

  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(403).json({ message: "No token provided" });
  }

  // ✅ Extract token from "Bearer xxx"
  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};