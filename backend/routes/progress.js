const express = require("express");
const router = express.Router();

const { getExerciseProgress } = require("../controllers/progressController");

router.get("/:exercise_id", getExerciseProgress);

module.exports = router;