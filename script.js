const questions = [
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: [
      { text: "var", correct: true },
      { text: "int", correct: false },
      { text: "string", correct: false },
      { text: "float", correct: false },
    ],
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: [
      { text: "//", correct: true },
      { text: "<!-- -->", correct: false },
      { text: "#", correct: false },
      { text: "/* */ only", correct: false },
    ],
  },
  {
    question: "Which data type is NOT primitive in JavaScript?",
    options: [
      { text: "String", correct: false },
      { text: "Number", correct: false },
      { text: "Object", correct: true },
      { text: "Boolean", correct: false },
    ],
  },
  {
    question: "How do you write 'Hello World' in the console?",
    options: [
      { text: "console.log('Hello World')", correct: true },
      { text: "print('Hello World')", correct: false },
      { text: "echo 'Hello World'", correct: false },
      { text: "System.out.println('Hello World')", correct: false },
    ],
  },
  {
    question: "Which operator is used to assign a value?",
    options: [
      { text: "=", correct: true },
      { text: "==", correct: false },
      { text: "===", correct: false },
      { text: "!=", correct: false },
    ],
  },
  {
    question: "What will typeof null return?",
    options: [
      { text: "null", correct: false },
      { text: "object", correct: true },
      { text: "undefined", correct: false },
      { text: "number", correct: false },
    ],
  },
  {
    question: "Which function converts JSON to a JavaScript object?",
    options: [
      { text: "JSON.parse()", correct: true },
      { text: "JSON.stringify()", correct: false },
      { text: "JSON.convert()", correct: false },
      { text: "JSON.toObject()", correct: false },
    ],
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false },
    ],
  },
  {
    question: "What is the result of 2 + '2' in JavaScript?",
    options: [
      { text: "4", correct: false },
      { text: "22", correct: true },
      { text: "NaN", correct: false },
      { text: "undefined", correct: false },
    ],
  },
  {
    question: "Which keyword is used to define a function?",
    options: [
      { text: "function", correct: true },
      { text: "func", correct: false },
      { text: "def", correct: false },
      { text: "method", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerText = "Next";
  showQuestion();
}

function showQuestion() {
  // Clear previous options
  optionsElement.innerHTML = "";
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText =
    currentQuestionIndex + 1 + ". " + currentQuestion.question;

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.innerText = option.text;
    button.classList.add("option-btn");
    button.addEventListener("click", () =>
      selectOption(button, option.correct),
    );
    optionsElement.appendChild(button);
  });
  nextButton.style.display = "none";
}

function selectOption(selectedButton, isCorrect) {
  // Disable all buttons
  const buttons = optionsElement.querySelectorAll("button");
  buttons.forEach((btn) => {
    btn.disabled = true;
    btn.style.cursor = "not-allowed";
  });
  // Highlight selected answer
  if (isCorrect) {
    selectedButton.style.backgroundColor = "#4caf50";
    selectedButton.style.color = "#fff";
    score++;
  } else {
    selectedButton.style.backgroundColor = "#f44336";
    selectedButton.style.color = "#fff";
    // Highlight the correct answer
    buttons.forEach((btn, idx) => {
      if (questions[currentQuestionIndex].options[idx].correct) {
        btn.style.backgroundColor = "#4caf50";
        btn.style.color = "#fff";
      }
    });
  }
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  questionElement.innerText = `Quiz Completed! You scored ${score} out of ${questions.length}.`;
  optionsElement.innerHTML = "";
  nextButton.innerText = "Restart Quiz";
  nextButton.style.display = "block";
  nextButton.onclick = () => {
    nextButton.onclick = null;
    startQuiz();
  };
}

// Start the quiz on page load
window.onload = startQuiz;
