const db = require("../config/db");

exports.getExercises = async (req, res) => {
  try {
    const sql = `
      SELECT 
        exercises.exercise_id,
        exercises.name,
        muscles.name AS muscle,
        equipments.name AS equipment
      FROM exercises
      LEFT JOIN muscles ON exercises.muscle_id = muscles.muscle_id
      LEFT JOIN equipments ON exercises.equipment_id = equipments.equipment_id
    `;
    
    const [results] = await db.query(sql);
    res.json(results);
  } catch (err) {
    console.error("getExercises Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};