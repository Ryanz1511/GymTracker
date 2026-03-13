const db = require("../config/db");

exports.getWeightSuggestion = (req, res) => {

  const exercise_id = req.params.exercise_id;

  const sql = `
    SELECT reps, weight_kg
    FROM workout_logs
    WHERE exercise_id = ?
    ORDER BY log_id DESC
    LIMIT 1
  `;

  db.query(sql, [exercise_id], (err, results) => {

    if (err) {
      return res.status(500).json(err);
    }

    if (results.length === 0) {
      return res.json({
        message: "Belum ada data latihan"
      });
    }

    const last = results[0];

    let nextWeight;

    if (last.reps >= 10) {
      nextWeight = last.weight_kg + 2.5;
    } else {
      nextWeight = last.weight_kg + 1;
    }

    res.json({
      last_weight: last.weight_kg,
      last_reps: last.reps,
      suggested_weight: nextWeight
    });

  });

};