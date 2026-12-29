
// CSS Quiz Questions
const questions = [
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: 1,
        explanation: "CSS stands for Cascading Style Sheets. It is used to style web pages."
    },
    {
        question: "Which HTML tag is used to link an external CSS file?",
        options: ["<style>", "<css>", "<link>", "<script>"],
        answer: 2,
        explanation: "The link tag connects an external CSS stylesheet to an HTML document."
    },
    {
        question: "Which property changes the text color?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: 2,
        explanation: "The color property changes the color of text."
    },
    {
        question: "Which property changes the background color?",
        options: ["background-color", "color", "bgcolor", "background-style"],
        answer: 0,
        explanation: "The background-color property sets the background color of an element."
    },
    {
        question: "Which symbol is used to select an ID in CSS?",
        options: [".", "#", "*", "&"],
        answer: 1,
        explanation: "The # symbol is used to select an element by its ID."
    },
    {
        question: "Which symbol is used to select a class?",
        options: ["#", ".", "@", "$"],
        answer: 1,
        explanation: "The dot (.) symbol is used to select a class in CSS."
    },
    {
        question: "Which CSS property controls the size of text?",
        options: ["font-style", "text-size", "font-size", "text-weight"],
        answer: 2,
        explanation: "The font-size property controls the size of text."
    },
    {
        question: "Which property creates space inside an element?",
        options: ["margin", "padding", "border", "spacing"],
        answer: 1,
        explanation: "Padding creates space between the content and its border."
    },
    {
        question: "Which CSS layout system is used for one-dimensional layouts?",
        options: ["Grid", "Float", "Flexbox", "Position"],
        answer: 2,
        explanation: "Flexbox is designed for one-dimensional layouts, either in a row or column."
    },
    {
        question: "Which property makes an element flexible?",
        options: [
            "display: block",
            "display: flex",
            "position: absolute",
            "float: left"
        ],
        answer: 1,
        explanation: "display: flex activates the CSS Flexbox layout system."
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

// Update Progress
function updateProgress() {
    const answered = document.querySelectorAll(
        '#questionsContainer input[type="radio"]:checked'
    ).length;

    const percentage = (answered / questions.length) * 100;

    progressBar.style.width = `${percentage}%`;
    progressText.textContent =
        `${answered} / ${questions.length} answered`;
}

// Countdown Display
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

// Listen for selected answers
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
                    ${isCorrect
                        ? "Correct Answer"
                        : selectedAnswer === -1
                        ? "Not Answered"
                        : "Incorrect Answer"}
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
