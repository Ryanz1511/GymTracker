const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Hash password asynchronously
    const hash = await bcrypt.hash(password, 10);
    
    const sql = "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)";
    await db.query(sql, [username, email, hash]);
    
    res.json({ message: "User registered" });
  } catch (err) {
    console.error("Register Error:", err.message);
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Email or username already exists" });
    }
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const sql = "SELECT * FROM users WHERE email = ?";
    const [results] = await db.query(sql, [email]);
    
    if (results.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }
    
    const user = results[0];
    
    // Compare password asynchronously
    const valid = await bcrypt.compare(password, user.password_hash);
    
    if (!valid) {
      return res.status(400).json({ message: "Wrong password" });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { id: user.user_id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    
    res.json({
      message: "Login success",
      user_id: user.user_id,
      token: token
    });
  } catch (err) {
    console.error("Login Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};