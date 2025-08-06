const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Tech Modern Language", correct: false },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlink Text Machine Language", correct: false }
    ]
  },
  {
    question: "Which company developed JavaScript?",
    answers: [
      { text: "Microsoft", correct: false },
      { text: "Google", correct: false },
      { text: "Netscape", correct: true },
      { text: "Apple", correct: false }
    ]
  },
  {
    question: "What is the default port for HTTP?",
    answers: [
      { text: "443", correct: false },
      { text: "80", correct: true },
      { text: "22", correct: false },
      { text: "21", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const scoreSpan = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(questionData) {
  questionElement.textContent = questionData.question;
  answerButtons.innerHTML = "";

  questionData.answers.forEach(answer => {
    const li = document.createElement("li");
    li.textContent = answer.text;
    li.addEventListener("click", () => selectAnswer(li, answer.correct));
    answerButtons.appendChild(li);
  });
}

function selectAnswer(element, correct) {
  const children = answerButtons.children;
  for (let child of children) {
    child.classList.add("wrong");
  }

  if (correct) {
    element.classList.remove("wrong");
    element.classList.add("correct");
    score++;
  }

  nextButton.classList.remove("hide");
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    nextButton.classList.add("hide");
    showQuestion(questions[currentQuestionIndex]);
  } else {
    showScore();
  }
});

function showScore() {
  document.getElementById("question-container").classList.add("hide");
  resultContainer.classList.remove("hide");
  scoreSpan.textContent = score + " / " + questions.length;
}

startQuiz();
