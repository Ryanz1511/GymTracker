const db = require("../config/db");

exports.createWorkout = (req, res) => {

  const { user_id, notes } = req.body;

  const sql = `
    INSERT INTO workouts (user_id, notes)
    VALUES (?, ?)
  `;

  db.query(sql, [user_id, notes], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Workout session created",
      workout_id: result.insertId
    });

  });

};