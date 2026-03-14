const db = require("../config/db");

exports.getExerciseProgress = async (req, res) => {
  try {
    const exercise_id = req.params.exercise_id;

    const sql = `
      SELECT 
        workouts.date,
        workout_logs.set_number,
        workout_logs.reps,
        workout_logs.weight_kg
      FROM workout_logs
      JOIN workouts 
        ON workout_logs.workout_id = workouts.workout_id
      WHERE workout_logs.exercise_id = ?
      ORDER BY workouts.date ASC
    `;

    const [results] = await db.query(sql, [exercise_id]);
    res.json(results);
  } catch (err) {
    console.error("getExerciseProgress Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};