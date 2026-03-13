const express = require("express");
const router = express.Router();

const { getStrengthProgress } = require("../controllers/strengthController");

router.get("/:exercise_id", getStrengthProgress);

module.exports = router;