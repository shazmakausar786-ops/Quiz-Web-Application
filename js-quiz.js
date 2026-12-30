
// JavaScript Quiz Questions
const questions = [
    {
        question: "What is JavaScript mainly used for?",
        options: [
            "Styling web pages",
            "Adding interactivity to web pages",
            "Creating database tables",
            "Designing images"
        ],
        answer: 1,
        explanation: "JavaScript adds interactivity and dynamic behavior to web pages."
    },
    {
        question: "Which keyword declares a variable that can be reassigned?",
        options: ["const", "let", "static", "define"],
        answer: 1,
        explanation: "The let keyword declares a block-scoped variable that can be reassigned."
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->", "/* */", "//", "#"],
        answer: 2,
        explanation: "Double forward slashes (//) are used for single-line comments."
    },
    {
        question: "Which function displays a message in the browser console?",
        options: ["alert()", "console.log()", "print()", "display()"],
        answer: 1,
        explanation: "console.log() displays information in the browser developer console."
    },
    {
        question: "Which data type represents true or false?",
        options: ["String", "Number", "Boolean", "Object"],
        answer: 2,
        explanation: "Boolean is a data type that represents true or false values."
    },
    {
        question: "Which operator is used for strict equality?",
        options: ["=", "==", "===", "!="],
        answer: 2,
        explanation: "The === operator compares both value and data type."
    },
    {
        question: "Which method adds an element to the end of an array?",
        options: ["pop()", "push()", "shift()", "remove()"],
        answer: 1,
        explanation: "The push() method adds one or more elements to the end of an array."
    },
    {
        question: "Which keyword is used to define a function?",
        options: ["function", "method", "define", "func"],
        answer: 0,
        explanation: "The function keyword is used to declare a JavaScript function."
    },
    {
        question: "Which method selects an HTML element by its ID?",
        options: [
            "getElementByClass()",
            "queryById()",
            "getElementById()",
            "selectElement()"
        ],
        answer: 2,
        explanation: "document.getElementById() selects an element using its unique ID."
    },
    {
        question: "Which event occurs when a user clicks an HTML element?",
        options: ["onchange", "onmouseover", "onclick", "onload"],
        answer: 2,
        explanation: "The click event occurs when a user clicks an element."
    }
];

// HTML Elements
const quizForm = document.getElementById("quizForm");
const questionsContainer = document.getElementById("questionsContainer");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const resultSection = document.getElementById("resultSection");
const retakeBtn = document.getElementById("retakeBtn");
const timerElement = document.getElementById("timer");

// Countdown Timer
let timeLeft = 10 * 60;
let timerInterval;

// Display Questions
function displayQuestions() {

    questionsContainer.innerHTML = "";

    questions.forEach((item, index) => {

        const questionCard = document.createElement("div");
        questionCard.className = "question-card";

        const number = document.createElement("p");
        number.className = "question-number";
        number.textContent = `QUESTION ${index + 1} / ${questions.length}`;

        const heading = document.createElement("h3");
        heading.textContent = `${index + 1}. ${item.question}`;

        const optionsDiv = document.createElement("div");
        optionsDiv.className = "options";

        item.options.forEach((option, optionIndex) => {

            const label = document.createElement("label");
            label.className = "option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `question${index}`;
            radio.value = optionIndex;

            const span = document.createElement("span");
            span.textContent = option;

            label.appendChild(radio);
            label.appendChild(span);

            optionsDiv.appendChild(label);

        });

        questionCard.appendChild(number);
        questionCard.appendChild(heading);
        questionCard.appendChild(optionsDiv);

        questionsContainer.appendChild(questionCard);

    });

    updateProgress();
}

// Update Progress Bar
function updateProgress() {

    const answered = document.querySelectorAll(
        '#questionsContainer input[type="radio"]:checked'
    ).length;

    const percentage = (answered / questions.length) * 100;

    progressBar.style.width = `${percentage}%`;
    progressBar.setAttribute("aria-valuenow", answered);

    progressText.textContent =
        `${answered} / ${questions.length} answered`;
}

// Update Timer Display
function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerElement.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 60) {
        timerElement.classList.add("timer-warning");
    } else {
        timerElement.classList.remove("timer-warning");
    }
}

// Start Timer
function startTimer() {

    clearInterval(timerInterval);

    updateTimer();

    timerInterval = setInterval(function() {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            quizForm.requestSubmit();

        }

    }, 1000);
}

// Detect Answer Selection
questionsContainer.addEventListener("change", updateProgress);

// Submit Quiz
quizForm.addEventListener("submit", function(event) {

    event.preventDefault();

    clearInterval(timerInterval);

    let score = 0;
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    let reviewHTML = "";

    questions.forEach((item, index) => {

        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        const selectedAnswer = selected
            ? Number(selected.value)
            : -1;

        const isCorrect = selectedAnswer === item.answer;

        if (selectedAnswer === -1) {
            unanswered++;
        }
        else if (isCorrect) {
            score++;
            correct++;
        }
        else {
            incorrect++;
        }

        const yourAnswer = selectedAnswer === -1
            ? "Not answered"
            : item.options[selectedAnswer];

        const correctAnswer = item.options[item.answer];

        reviewHTML += `
            <div class="review-item">

                <h4>${index + 1}. ${item.question}</h4>

                <p>
                    <strong>Your Answer:</strong> ${yourAnswer}
                </p>

                <p>
                    <strong>Correct Answer:</strong> ${correctAnswer}
                </p>

                <p class="review-status">
                    ${isCorrect
                        ? "Correct Answer"
                        : selectedAnswer === -1
                        ? "Not Answered"
                        : "Incorrect Answer"}
                </p>

                <p>
                    <strong>Explanation:</strong> ${item.explanation}
                </p>

            </div>
        `;

    });

    // Calculate Percentage
    const percentage = (score / questions.length) * 100;

    // Calculate Grade
    let grade;

    if (percentage >= 80) {
        grade = "Excellent Performance!";
    }
    else if (percentage >= 60) {
        grade = "Good Performance!";
    }
    else if (percentage >= 40) {
        grade = "Keep Practicing!";
    }
    else {
        grade = "Needs Improvement!";
    }

    // Display Results
    document.getElementById("score").textContent =
        `${score} / ${questions.length}`;

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    document.getElementById("grade").textContent = grade;

    document.getElementById("correct").textContent = correct;

    document.getElementById("incorrect").textContent = incorrect;

    document.getElementById("unanswered").textContent = unanswered;

    document.getElementById("answerReview").innerHTML = reviewHTML;

    // Hide Questions and Show Result
    quizForm.hidden = true;
    resultSection.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Retake Quiz
retakeBtn.addEventListener("click", function() {

    quizForm.reset();

    quizForm.hidden = false;
    resultSection.hidden = true;

    timeLeft = 10 * 60;

    displayQuestions();
    startTimer();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Start Quiz
displayQuestions();
startTimer();
