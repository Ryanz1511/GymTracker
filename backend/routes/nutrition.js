const express = require("express");
const router = express.Router();

const { getNutritionPlan } = require("../controllers/nutritionController");

router.get("/", getNutritionPlan);

module.exports = router;