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

app.use("/api/auth", authRoutes);
app.use("/api/exercises", exerciseRoutes);
app.use("/api/workouts", workoutRoutes);
app.use("/api/workout-logs", workoutLogRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/suggestion", suggestionRoutes);
app.use("/api/strength", strengthRoutes);
app.use("/api/program", programRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});