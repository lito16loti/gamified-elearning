const user = JSON.parse(localStorage.getItem("user"));

if (!user || user.role !== "admin") {
  alert("Access denied");
  window.location.href = "login.html";
}

let questions = JSON.parse(localStorage.getItem("questions")) || [];

function addQuestion() {
  const q = document.getElementById("question").value;
  const opt1 = document.getElementById("opt1").value;
  const opt2 = document.getElementById("opt2").value;
  const opt3 = document.getElementById("opt3").value;
  const ans = parseInt(document.getElementById("answer").value);

  const newQ = {
    q: q,
    options: [opt1, opt2, opt3],
    answer: ans
  };

  questions.push(newQ);
  localStorage.setItem("questions", JSON.stringify(questions));

  displayQuestions();
}

function displayQuestions() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  questions.forEach((q, i) => {
    const li = document.createElement("li");
    li.textContent = q.q;
    list.appendChild(li);
  });
}

displayQuestions();