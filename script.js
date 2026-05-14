const categories = {
    "HTML": [
        {
            question: "Which attribute is used to specify the URL of a link?",
            answers: [
                { text: "src", correct: false},
                { text: "href", correct: true},
                { text: "link", correct: false},
                { text: "url", correct: false},
            ]
        },
        {
            question: "What does HTML stand for?",
            answers: [
                { text: "Hyper Text Markup Language", correct: true},
                { text: "Home Tool Markup Language", correct: false},
                { text: "Hyperlinks and Text Markup Language", correct: false},
                { text: "Hyper Text Management Language", correct: false},
            ]
        },
        {
            question: "The correct sequence of HTML tags for starting a webpage is ",
            answers: [
                { text: "Head, Title, HTML, body", correct: false},
                { text: "HTML, Body, Title, Head", correct: false},
                { text: "HTML, Head, Title, Body", correct: false},
                { text: "HTML, Head, Title, Body", correct: true},
            ]
        },
        {
            question: "Which of the following HTML attribute is used to define inline styles?",
            answers: [
                { text: "style", correct: true},
                { text: "type", correct: false},
                { text: "class", correct: false},
                { text: "None of the above", correct: false},
            ]
        },
        {
        question: " A program in HTML can be rendered and read by",
            answers: [
                { text: "Web browser", correct: true},
                { text: "Server", correct: false},
                { text: "Interpreter", correct: false},
                { text: "None of the above", correct: false},
            ]
        }    
    ],
    "CSS": [
        {
            question: "How do you make text bold in CSS?",
            answers: [
                { text: "font-weight: bold;", correct: true},
                { text: "text-weight: bold;", correct: false},
                { text: "font-style: bold;", correct: false},
                { text: "text-style: bold;", correct: false},
            ]
        },
        {
            question: "Which property is used to change the background color in CSS?",
            answers: [
                { text: "color", correct: false},
                { text: "background-color", correct: true},
                { text: "bgcolor", correct: false},
                { text: "background", correct: false},
            ]
        },
        {
            question: "The CSS property used to control the element's font-size is",
            answers: [
                { text: "text-style", correct: false},
                { text: "text-size", correct: false},
                { text: "font-size", correct: true},
                { text: "None of the above", correct: false},
            ]
        },
        {
            question: "The HTML attribute used to define the inline styles is",
            answers: [
                { text: "style", correct: true},
                { text: "styles", correct: false},
                { text: "class", correct: false},
                { text: "None of the above", correct: false},
            ]
        },
        {
            question: "Are the negative values allowed in padding property?",
            answers: [
                { text: "Yes", correct: false},
                { text: "No", correct: true},
                { text: "Can't say", correct: false},
                { text: "May be", correct: false},
            ]
        }
    ],
    "JavaScript": [
        {
            question: "What does 'var' declare in JavaScript?",
            answers: [
                { text: "A variable", correct: true},
                { text: "A function", correct: false},
                { text: "A class", correct: false},
                { text: "A constant", correct: false},
            ]
        },
        {
            question: "How do you define a function in JavaScript?",
            answers: [
                { text: "function myFunction()", correct: true},
                { text: "def myFunction()", correct: false},
                { text: "myFunction()", correct: false},
                { text: "function:myFunction()", correct: false},
            ]
        },
        {
            question: "Which type of JavaScript language is ",
            answers: [
                { text: "Object-Oriented", correct: false},
                { text: "Object-Based", correct: true},
                { text: "Assembly-language)", correct: false},
                { text: "High-level", correct: false},
            ]
        },
        {
            question: "Which one of the following also known as Conditional Expression:",
            answers: [
                { text: "Alternative to if-else", correct: false},
                { text: "Switch statement", correct: false},
                { text: "If-then-else statement", correct: false},
                { text: "immediate if", correct: true},
            ]
        },
        {
            question: "When interpreter encounters an empty statements, what it will do:",
            answers: [
                { text: "Shows a warning", correct: false},
                { text: "Prompts to complete the statement", correct: false},
                { text: "Throws an errorIgnores the statements", correct: false},
                { text: "Ignores the statements", correct: true},
            ]
        }
    ],
    "Python": [
        {
            question: "How do you create a list in Python?",
            answers: [
                {text: "list = ()", correct: false},
                {text: "list = []", correct: true},
                {text: "list = {}", correct: false},
                {text: "list = <>", correct: false},
            ]
        },
        {
            question: "What keyword is used to define a function in Python?",
            answers: [
                {text: "def", correct: true},
                {text: "function", correct: false},
                {text: "fun", correct: false},
                {text: "define", correct: false},
            ]
        },
        {
            question: "What is the maximum possible length of an identifier?",
            answers: [
                {text: "16", correct: false},
                {text: "32", correct: false},
                {text: "64", correct: false},
                {text: "none of these", correct: true},
            ]
        },
        {
            question: "Who developed the Python language?",
            answers: [
                {text: "Zim Den", correct: false},
                {text: "Guido van Rossum", correct: true},
                {text: "Niene Stom", correct: false},
                {text: "Wick van Rossum", correct: false},
            ]
        },
        {
            question: "In which language is Python written?",
            answers: [
                {text: "English", correct: false},
                {text: "C", correct: true},
                {text: "PHP", correct: false},
                {text: "none of these", correct: false},
            ]
        }
    ],
    "C++": [
        {
            question: "How do you declare a constant in C++?",
            answers: [
                {text: "const int x = 10;", correct: true},
                {text: "constant int x = 10", correct: false},
                {text: "int constant x = 10;", correct: false},
                {text: "const x = 10;", correct: false},
            ]
        },
        {
            question: "What is the correct syntax to create a function in C++?",
            answers: [
                {text: "void myFunction() {}", correct: true},
                {text: "function myFunction() {}", correct: false},
                {text: "def myFunction() {}", correct: false},
                {text: "function: myFunction() {}", correct: false},
            ]
        },
        {
            question: "Which of the following is the address operator?",
            answers: [
                { text: "@", correct: false},
                { text: "#", correct: false},
                { text: "&", correct: true},
                { text: "%", correct: false},
            ]
        },
        {
            question: "C++ is a ___ type of language.",
            answers: [
                { text: "High-level Language", correct: false},
                { text: "Low-level language", correct: false},
                { text: "Middle-level language", correct: true},
                { text: "None of the above", correct: false},
            ]
        },
        {
            question: "Which of the following is the correct syntax for declaring the array?",
            answers: [
                { text: "init array []", correct: false},
                { text: "int array [5];", correct: true},
                { text: "Array[5];", correct: false},
                { text: "None of the above", correct: false},
            ]
        }
    ]
};

const mainPage = document.getElementById("main-page");
const categoryPage = document.getElementById("category-page");
const quizPage = document.getElementById("quiz-page");
const startButton = document.getElementById("start-btn");
const categoryButtons = document.querySelectorAll(".category-btn");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");

let selectedCategory = "";
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;

startButton.addEventListener("click", () => {
    mainPage.style.display = "none";
    categoryPage.style.display = "block";
});

categoryButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        selectedCategory = e.target.dataset.category;
        categoryPage.style.display = "none";
        quizPage.style.display = "block";
        startQuiz();
    });
});

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = categories[selectedCategory][currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });

    timeLeft = 15;
    timerElement.innerHTML = timeLeft;
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        handleNextButton();
    } else {
        timeLeft--;
        timerElement.innerHTML = timeLeft;
    }
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    clearInterval(timerInterval);
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${categories[selectedCategory].length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < categories[selectedCategory].length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < categories[selectedCategory].length) {
        handleNextButton();
    } else {
        startQuiz();
        categoryPage.style.display = "block";
        quizPage.style.display = "none";
    }
});
