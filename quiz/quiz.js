const start = document.getElementById("start");
const display = document.getElementById("container");

let questions = [];
let currentQuestionIndex = 0;
let score = 0;

async function loadQuizData() {
  try {
    const response = await fetch("./quiz.json");
    const data = await response.json();
    questions = data.questions;
  } catch (error) {
    console.error("Failed to load quiz.json:", error);
    display.innerHTML = "<p>Error loading quiz questions. Make sure you are using a local server!</p>";
  }
}

start.addEventListener("click", () => {
  if (questions.length > 0) {
    showQuestion();
  }
});

function showQuestion() {
  const currentQ = questions[currentQuestionIndex];
  display.innerHTML = `
    <h2>Question ${currentQuestionIndex + 1} of ${questions.length}</h2>
    <p>${currentQ.question}</p>
    <div id="options-container"></div>
  `;

  const optionsContainer = document.getElementById("options-container");

  currentQ.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.textContent = optionText;
    button.style.display = "block";
    button.style.margin = "8px 0";

    button.addEventListener("click", () => handleAnswer(index));
    optionsContainer.appendChild(button);
  });
}

function handleAnswer(selectedIndex) {
  if (selectedIndex === questions[currentQuestionIndex].correctAnswer) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  display.innerHTML = `
    <h2>Quiz Complete!</h2>
    <p>You scored ${score} out of ${questions.length}.</p>
    <button onclick="location.reload()">Restart Quiz</button>
  `;
}

loadQuizData();
