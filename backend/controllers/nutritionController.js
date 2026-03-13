const db = require("../config/db");

exports.getNutritionPlan = (req, res) => {

  const weight = parseFloat(req.query.weight);
  const goal = req.query.goal;

  if (!weight || !goal) {
    return res.status(400).json({
      message: "weight dan goal diperlukan"
    });
  }

  let proteinPerKg;

  if (goal === "bulking") proteinPerKg = 1.8;
  else if (goal === "cutting") proteinPerKg = 2.0;
  else proteinPerKg = 1.4;

  const proteinNeed = (weight * proteinPerKg).toFixed(1);

  const sql = `
    SELECT name, protein_100g, calories_100g
    FROM foods
    WHERE best_for = ? OR best_for = 'both'
  `;

  db.query(sql, [goal], (err, foods) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      weight: weight,
      goal: goal,
      daily_protein_need: proteinNeed + " g",
      recommended_foods: foods
    });

  });

};