const db = require("../config/db");

exports.createWorkout = async (req, res) => {
  try {
    const { user_id, notes } = req.body;

    const sql = `
      INSERT INTO workouts (user_id, notes)
      VALUES (?, ?)
    `;

    const [result] = await db.query(sql, [user_id, notes]);

    res.json({
      message: "Workout session created",
      workout_id: result.insertId
    });
  } catch (err) {
    console.error("createWorkout Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};