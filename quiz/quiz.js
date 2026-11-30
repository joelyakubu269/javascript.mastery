const start= document.getElementById("start")
const display= doocument.getElementById("container")
let currentQuestionIndex = 0;
let score = 0;
  // fetch the json file while the page loads
  async function loadQuizData(){
    try{
      const response = await fetch("./quiz.json")
      const data = await response.json()
      questions= data.questions
    }catch(error){
      console.error("Failed to load quiz.json:", error);
    display.innerHTML = "<p>Error loading quiz questions. Make sure you are using a local server!</p>";
    }
  }
    start.addEventListener("click",()=>{
      if (questions.length > 0) {
    showQuestion();
  }
    })
    function showQuestion() {
  const currentQ = questions[currentQuestionIndex];
  app.innerHTML = `
    <h2>Question ${currentQuestionIndex + 1} of ${questions.length}</h2>
    <p>${currentQ.question}</p>
    <div id="options-container"></div>
  `;
    }
    const optionsContainer = document.getElementById('options-container');

  // Create a button for each answer choice
  currentQ.options.forEach((optionText, index) => {
    const button = document.createElement('button');
    button.textContent = optionText;
    button.style.display = 'block';
    button.style.margin = '8px 0';
    
    button.addEventListener('click', () => handleAnswer(index));
    optionsContainer.appendChild(button);
  });
  function handleAnswer(selectedIndex) {
  if (selectedIndex === questions[currentQuestionIndex].answer) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion(); // Overwrites with next question
  } else {
    showResults();  // Overwrites with final score
  }
}