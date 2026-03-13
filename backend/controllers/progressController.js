const db = require("../config/db");

exports.getExerciseProgress = (req, res) => {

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

  db.query(sql, [exercise_id], (err, results) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);

  });

};