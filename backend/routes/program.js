const express = require("express");
const router = express.Router();

const { generateProgram } = require("../controllers/programController");

router.get("/", generateProgram);

module.exports = router;