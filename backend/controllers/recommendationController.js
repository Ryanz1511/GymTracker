const db = require("../config/db");

exports.getRecommendations = (req, res) => {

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

  db.query(sql, params, (err, results) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);

  });

};