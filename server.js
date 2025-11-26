const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, "public")));

app.post("/generate", (req, res) => {
  const { skillName, goal, Hours } = req.body;

  if (!skillName) {
    return res.status(400).json({ error: "skillName is required" });
  }

  const blueprint = {
    skillName,
    description: `A learning blueprint for ${skillName}`,
    difficulty: "beginner",
    estimatedTime: "4-8 weeks",
    goal: goal || "not specified",
    hoursPerDay: Hours || "2", 
    prerequisites: ["Basic fundamentals"],
    learningPath: [
      {
        phase: "Foundation",
        topics: ["Core concepts", "Basic terminology"],
        duration: "2-3 weeks",
      },
      {
        phase: "Practical",
        topics: ["Hands-on projects"],
        duration: "2-4 weeks",
      },
    ],
  };

  res.json(blueprint);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
