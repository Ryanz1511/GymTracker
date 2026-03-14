const db = require("../config/db");

exports.getNutritionPlan = async (req, res) => {
  try {
    const weight = parseFloat(req.query.weight);
    const goal = req.query.goal;

    if (!weight || !goal) {
      return res.status(400).json({ message: "weight dan goal diperlukan" });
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

    const [foods] = await db.query(sql, [goal]);

    res.json({
      weight: weight,
      goal: goal,
      daily_protein_need: proteinNeed + " g",
      recommended_foods: foods
    });
  } catch (err) {
    console.error("getNutritionPlan Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};