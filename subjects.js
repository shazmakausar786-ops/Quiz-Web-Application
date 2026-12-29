
// Select all quiz buttons
const quizButtons = document.querySelectorAll(".quiz-btn");

// Add click event to each quiz button
quizButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        // Stop the page from opening immediately
        event.preventDefault();

        // Get selected subject and quiz page link
        const subject = button.dataset.subject;
        const quizPage = button.getAttribute("href");

        // Save selected subject temporarily
        sessionStorage.setItem("selectedSubject", subject);

        // Create confirmation popup
        const overlay = document.createElement("div");
        overlay.className = "confirmation-overlay";

        overlay.innerHTML = `
            <div class="confirmation-box">

                <div class="confirmation-icon">✓</div>

                <h2>Ready to Attempt Your Quiz?</h2>

                <p class="confirmation-subject">
                    You have selected <strong>${subject}</strong>.
                </p>

                <p class="confirmation-message">
                    Your quiz is ready to begin. Please read each
                    question carefully and manage your time wisely.
                </p>

                <div class="confirmation-details">
                    <div>
                        <strong>10 Minutes</strong>
                        <span>Time Limit</span>
                    </div>

                    <div>
                        <strong>10 Questions</strong>
                        <span>Total Questions</span>
                    </div>
                </div>

                <p class="confirmation-note">
                    Click Start Now when you are ready.
                </p>

                <div class="confirmation-buttons">
                    <button class="cancel-btn" type="button">
                        Go Back
                    </button>

                    <button class="start-now-btn" type="button">
                        Start Now →
                    </button>
                </div>

            </div>
        `;

        document.body.appendChild(overlay);

        // Go Back button
        overlay.querySelector(".cancel-btn").addEventListener("click", function() {
            overlay.remove();
        });

        // Start Now button
        overlay.querySelector(".start-now-btn").addEventListener("click", function() {
            window.location.href = quizPage;
        });

    });

});
