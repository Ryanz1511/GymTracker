exports.generateProgram = async (req, res) => {
  try {
    const goal = req.query.goal;

    if (!goal) {
      return res.status(400).json({ message: "goal diperlukan" });
    }

  let program;

  if (goal === "bulking") {

    program = {
      goal: "Bulking Program",
      frequency: "5 days per week",
      days: [
        {
          day: "Chest",
          exercises: [
            { name: "Bench Press", sets: 4, reps: "8-12" },
            { name: "Incline Dumbbell Press", sets: 3, reps: "10-12" },
            { name: "Chest Fly", sets: 3, reps: "12-15" }
          ]
        },
        {
          day: "Back",
          exercises: [
            { name: "Deadlift", sets: 4, reps: "6-8" },
            { name: "Lat Pulldown", sets: 3, reps: "10-12" },
            { name: "Seated Row", sets: 3, reps: "10-12" }
          ]
        }
      ]
    };

  }

  else if (goal === "strength") {

    program = {
      goal: "Strength Program",
      frequency: "4 days per week",
      days: [
        {
          day: "Upper Body",
          exercises: [
            { name: "Bench Press", sets: 5, reps: "5" },
            { name: "Pull Up", sets: 4, reps: "6" },
            { name: "Overhead Press", sets: 4, reps: "5" }
          ]
        },
        {
          day: "Lower Body",
          exercises: [
            { name: "Squat", sets: 5, reps: "5" },
            { name: "Deadlift", sets: 4, reps: "4" },
            { name: "Leg Press", sets: 3, reps: "6" }
          ]
        }
      ]
    };

  }

  else {

    program = {
      goal: "Fat Loss Program",
      frequency: "5 days per week",
      days: [
        {
          day: "Full Body",
          exercises: [
            { name: "Squat", sets: 3, reps: "12" },
            { name: "Push Up", sets: 3, reps: "15" },
            { name: "Row", sets: 3, reps: "12" }
          ]
        },
        {
          day: "Cardio",
          exercises: [
            { name: "Running", duration: "20 min" },
            { name: "Jump Rope", duration: "10 min" }
          ]
        }
      ]
    };

  }

    res.json(program);
  } catch (err) {
    console.error("generateProgram Error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};