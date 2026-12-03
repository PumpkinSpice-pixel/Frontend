const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");

const questionContainer = document.getElementById("question-container");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

let shuffledQuestions, currentQuestionIndex;
let score = 0;

startBtn.addEventListener("click", startGame);

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  setNextQuestion();
});

function startGame() {
  startBtn.classList.add("hide");
  shuffledQuestions = questions.sort(() => Math.random() - 0.5);
  currentQuestionIndex = 0;
  questionContainer.classList.remove("hide");
  setNextQuestion();
  score = 0;
  document.getElementById("right-answer").innerText = score;
}

function setNextQuestion() {
  resetState();
  showQuestion(shuffledQuestions[currentQuestionIndex]);
}

function showQuestion(questions) {
  questionElement.innerText = questions.question;
  questions.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  clearStatusClass(document.body);
  nextBtn.classList.add("hide");
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct;

  setStatusClass(document.body, correct);
  Array.from(answerButtons.children).forEach((button) => {
    setStatusClass(button, button.dataset.correct);
  });
  if (shuffledQuestions.length > currentQuestionIndex + 1) {
    nextBtn.classList.remove("hide");
  } else {
    startBtn.innerText = "restart";
    startBtn.classList.remove("hide");
  }
  if ((selectedButton.dataset = correct)) {
    document.getElementById("score").classList.remove("hide");
    score++;
    currentQuestionIndex++;
    setNextQuestion();
  }
  document.getElementById("right-answer").innerText = score;
}

function setStatusClass(element, correct) {
  clearStatusClass(element);
  if (correct) {
    element.classList.add("correct");
  } else {
    element.classList.add("incorrect");
  }
}

function clearStatusClass(element) {
  element.classList.remove("correct");
  element.classList.remove("incorrect");
}

const questions = [
  {
    question: "which one of these is a JavaScript framework?",
    answers: [
      { text: "Python", correct: false },
      { text: "Django", correct: false },
      { text: "React", correct: true },
      { text: "Eclipse", correct: false },
    ],
  },
  {
    question: "The song 'So far so fake' is a hit song of which group?",
    answers: [
      { text: "Panic! At The Disco", correct: false },
      { text: "Pierce the veil", correct: true },
      { text: "Fall out Boy", correct: false },
      { text: "Twenty on pilots", correct: false },
    ],
  },
  {
    question:
      "The running joke 'It's only one person' is aimed at which artist?",
    answers: [
      { text: "Maroon 5", correct: false },
      { text: "Chase Atlantic", correct: false },
      { text: "Artic Monkeys", correct: false },
      { text: "Tame Impala", correct: true },
    ],
  },
];
