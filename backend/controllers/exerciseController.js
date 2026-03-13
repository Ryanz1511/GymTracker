const db = require("../config/db");

exports.getExercises = (req, res) => {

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

  db.query(sql, (err, results) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);

  });

};