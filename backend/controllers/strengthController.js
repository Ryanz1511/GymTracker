const db = require("../config/db");

exports.getStrengthProgress = async (req, res) => {
  try {
    const exercise_id = req.params.exercise_id;

    const sql = `
      SELECT w.date, l.weight_kg, l.reps
      FROM workout_logs l
      JOIN workouts w ON l.workout_id = w.workout_id
      WHERE l.exercise_id = ?
      ORDER BY w.date
    `;

    const [rows] = await db.query(sql, [exercise_id]);

    if (rows.length === 0) {
      return res.json({ message: "Belum ada data latihan" });
    }

    const progress = rows.map(row => {
      const oneRM = row.weight_kg * (1 + row.reps / 30);
      return {
        date: row.date,
        weight: row.weight_kg,
        reps: row.reps,
        estimated_1RM: parseFloat(oneRM.toFixed(2))
      };
    });

    res.json(progress);
  } catch (err) {
    console.error("getStrengthProgress Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};