require("dotenv").config();
const express = require("express");
const cors = require("cors");
const exerciseRoutes = require("./routes/exercises");
const workoutRoutes = require("./routes/workouts");
const workoutLogRoutes = require("./routes/workoutLogs");
const progressRoutes = require("./routes/progress");
const recommendationRoutes = require("./routes/recommendations");
const nutritionRoutes = require("./routes/nutrition");
const suggestionRoutes = require("./routes/suggestion");
const strengthRoutes = require("./routes/strength");
const programRoutes = require("./routes/program");


const app = express();


app.use(cors());
app.use(express.json());  

const authRoutes = require("./routes/auth");
const authMiddleware = require("./middleware/authMiddleware");

app.use("/api/auth", authRoutes);
app.use("/api/exercises", authMiddleware, exerciseRoutes);
app.use("/api/workouts", authMiddleware, workoutRoutes);
app.use("/api/workout-logs", authMiddleware, workoutLogRoutes);
app.use("/api/progress", authMiddleware, progressRoutes);
app.use("/api/recommendations", authMiddleware, recommendationRoutes);
app.use("/api/nutrition", authMiddleware, nutritionRoutes);
app.use("/api/suggestion", authMiddleware, suggestionRoutes);
app.use("/api/strength", authMiddleware, strengthRoutes);
app.use("/api/program", authMiddleware, programRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});