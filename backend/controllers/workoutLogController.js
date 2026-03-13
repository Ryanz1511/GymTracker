const db = require("../config/db");

exports.addWorkoutLog = (req, res) => {

  const { workout_id, exercise_id, set_number, reps, weight_kg } = req.body;

  const sql = `
    INSERT INTO workout_logs 
    (workout_id, exercise_id, set_number, reps, weight_kg)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [workout_id, exercise_id, set_number, reps, weight_kg], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Workout log added",
      log_id: result.insertId
    });

  });

};