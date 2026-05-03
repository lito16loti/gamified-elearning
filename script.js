let questions = JSON.parse(localStorage.getItem("questions")) || [
  {
    q: "Default: Derivative of x²?",
    options: ["2x", "x", "x²"],
    answer: 0
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  const q = questions[current];
  questionEl.textContent = q.q;
  optionsEl.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;

    btn.addEventListener("click", () => {
      if (index === q.answer) {
        score++;
        alert("✅ Correct!");
      } else {
        alert("❌ Wrong!");
      }
    });

    optionsEl.appendChild(btn);
  });
}

nextBtn.addEventListener("click", () => {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz-container").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  let xp = score * 50;

  document.getElementById("score").textContent = score;
  document.getElementById("xp").textContent = xp;

  saveScore(user.username, xp);
}

function saveScore(name, xp) {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

  leaderboard.push({ name, xp });

  leaderboard.sort((a, b) => b.xp - a.xp);

  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

function loadLeaderboard() {
  const list = document.getElementById("leaderboard");
  list.innerHTML = "";

  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

  leaderboard.forEach((player, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${player.name} - ${player.xp} XP`;
    list.appendChild(li);
  });
}

loadQuestion();

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  window.location.href = "login.html";
}