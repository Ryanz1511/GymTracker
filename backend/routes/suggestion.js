const express = require("express");
const router = express.Router();

const { getWeightSuggestion } = require("../controllers/suggestionController");

router.get("/:exercise_id", getWeightSuggestion);

module.exports = router;