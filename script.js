
const quizButtons = document.querySelectorAll(".quiz-btn");

quizButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const subject = button.dataset.subject;

        sessionStorage.setItem("selectedSubject", subject);

    });

});
