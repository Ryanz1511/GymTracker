const db = require("../config/db");

exports.addWorkoutLog = async (req, res) => {
  try {
    const { workout_id, exercise_id, set_number, reps, weight_kg } = req.body;

    const sql = `
      INSERT INTO workout_logs 
      (workout_id, exercise_id, set_number, reps, weight_kg)
      VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [workout_id, exercise_id, set_number, reps, weight_kg]);

    res.json({
      message: "Workout log added",
      log_id: result.insertId
    });
  } catch (err) {
    console.error("addWorkoutLog Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};