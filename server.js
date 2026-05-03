const express = require("express");
const app = express();
app.use(express.json());
app.use(require("cors")());

let questions = [];
let leaderboard = [];

// Add question
app.post("/add-question", (req, res) => {
  questions.push(req.body);
  res.send("Question added");
});

// Get questions
app.get("/questions", (req, res) => {
  res.json(questions);
});

// Save score
app.post("/score", (req, res) => {
  leaderboard.push(req.body);
  leaderboard.sort((a,b)=>b.xp-a.xp);
  res.send("Score saved");
});

// Get leaderboard
app.get("/leaderboard", (req, res) => {
  res.json(leaderboard);
});

app.listen(3000, () => console.log("Server running on port 3000"));
