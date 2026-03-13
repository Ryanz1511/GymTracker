const db = require("../config/db");
const bcrypt = require("bcrypt");

exports.register = (req, res) => {

  const { username, email, password } = req.body;

  const hash = bcrypt.hashSync(password, 10);

  const sql = "INSERT INTO users (username,email,password_hash) VALUES (?,?,?)";

  db.query(sql, [username, email, hash], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "User registered"
    });

  });

};

exports.login = (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], (err, results) => {

    if (err) {
      return res.status(500).json(err);
    }

    if (results.length === 0) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const user = results[0];

    const valid = bcrypt.compareSync(password, user.password_hash);

    if (!valid) {
      return res.status(400).json({
        message: "Wrong password"
      });
    }

    res.json({
      message: "Login success",
      user_id: user.user_id
    });

  });

};