const start= document.getElementById("start")
const display= doocument.getElementById("container")
let currentQuestionIndex = 0;
let score = 0;
    start.addEventListener("click",()=>{

    })
    function showQuestion() {
  const currentQ = questions[currentQuestionIndex];
  app.innerHTML = `
    <h2>Question ${currentQuestionIndex + 1} of ${questions.length}</h2>
    <p>${currentQ.question}</p>
    <div id="options-container"></div>
  `;
    }