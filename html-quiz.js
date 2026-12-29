
// HTML Quiz Questions
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0,
        explanation: "HTML stands for Hyper Text Markup Language."
    },
    {
        question: "Which tag is used for the largest heading?",
        options: ["h6", "head", "h1", "heading"],
        answer: 2,
        explanation: "The h1 tag represents the largest and most important heading."
    },
    {
        question: "Which tag is used to create a paragraph?",
        options: ["p", "para", "text", "pg"],
        answer: 0,
        explanation: "The p tag is used to define a paragraph."
    },
    {
        question: "Which attribute specifies an image location?",
        options: ["href", "src", "link", "alt"],
        answer: 1,
        explanation: "The src attribute specifies the path or URL of an image."
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["link", "a", "href", "url"],
        answer: 1,
        explanation: "The a (anchor) tag creates hyperlinks."
    },
    {
        question: "Which tag is used for a line break?",
        options: ["break", "lb", "br", "hr"],
        answer: 2,
        explanation: "The br tag inserts a line break."
    },
    {
        question: "Which tag creates an unordered list?",
        options: ["ol", "li", "ul", "list"],
        answer: 2,
        explanation: "The ul tag creates an unordered (bulleted) list."
    },
    {
        question: "Which attribute opens a link in a new tab?",
        options: [
            "target='_blank'",
            "new='tab'",
            "open='new'",
            "href='_blank'"
        ],
        answer: 0,
        explanation: "The target='_blank' attribute opens a link in a new tab or window."
    },
    {
        question: "Which tag defines a table row?",
        options: ["td", "tr", "th", "table-row"],
        answer: 1,
        explanation: "The tr tag defines a row in an HTML table."
    },
    {
        question: "Which declaration defines an HTML5 document?",
        options: [
            "html5",
            "!DOCTYPE html",
            "doctype",
            "html version='5'"
        ],
        answer: 1,
        explanation: "The <!DOCTYPE html> declaration tells the browser to use HTML5."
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

// Display all questions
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

// Update progress bar
function updateProgress() {
    const answered = document.querySelectorAll(
        '#questionsContainer input[type="radio"]:checked'
    ).length;

    const percentage = (answered / questions.length) * 100;

    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${answered} / ${questions.length} answered`;
}

// Listen for answer selection
questionsContainer.addEventListener("change", updateProgress);

// Submit quiz and calculate result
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
        } else if (isCorrect) {
            score++;
            correct++;
        } else {
            incorrect++;
        }

        const yourAnswer = selectedAnswer === -1
            ? "Not answered"
            : item.options[selectedAnswer];

        const correctAnswer = item.options[item.answer];

        reviewHTML += `
            <div class="review-item">
                <h4>${index + 1}. ${item.question}</h4>
                <p><strong>Your Answer:</strong> ${yourAnswer}</p>
                <p><strong>Correct Answer:</strong> ${correctAnswer}</p>
                <p class="review-status">
                    ${isCorrect ? "Correct Answer" :
                    selectedAnswer === -1 ? "Not Answered" : "Incorrect Answer"}
                </p>
                <p><strong>Explanation:</strong> ${item.explanation}</p>
            </div>
        `;
    });

    const percentage = (score / questions.length) * 100;

    let grade;

    if (percentage >= 80) {
        grade = "Excellent Performance!";
    } else if (percentage >= 60) {
        grade = "Good Performance!";
    } else if (percentage >= 40) {
        grade = "Keep Practicing!";
    } else {
        grade = "Needs Improvement!";
    }

    document.getElementById("score").textContent =
        `${score} / ${questions.length}`;

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    document.getElementById("grade").textContent = grade;

    document.getElementById("correct").textContent = correct;
    document.getElementById("incorrect").textContent = incorrect;
    document.getElementById("unanswered").textContent = unanswered;

    document.getElementById("answerReview").innerHTML = reviewHTML;

    quizForm.hidden = true;
    resultSection.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Retake quiz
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

// Start quiz
displayQuestions();
startTimer();
