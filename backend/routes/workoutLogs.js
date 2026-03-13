const express = require("express");
const router = express.Router();

const { addWorkoutLog } = require("../controllers/workoutLogController");

router.post("/", addWorkoutLog);

module.exports = router;
