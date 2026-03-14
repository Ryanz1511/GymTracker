const db = require("../config/db");

exports.getRecommendations = async (req, res) => {
  try {
    const { muscle, equipment } = req.query;

    let sql = `
      SELECT 
        exercises.exercise_id,
        exercises.name,
        muscles.name AS muscle,
        equipments.name AS equipment
      FROM exercises
      JOIN muscles ON exercises.muscle_id = muscles.muscle_id
      JOIN equipments ON exercises.equipment_id = equipments.equipment_id
      WHERE 1=1
    `;

    const params = [];

    if (muscle) {
      sql += " AND muscles.name = ?";
      params.push(muscle);
    }

    if (equipment) {
      sql += " AND equipments.name = ?";
      params.push(equipment);
    }

    const [results] = await db.query(sql, params);
    res.json(results);
  } catch (err) {
    console.error("getRecommendations Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};