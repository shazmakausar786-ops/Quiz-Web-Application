
// Get theme selector
const themeSelector = document.getElementById("themeSelector");

// Get saved theme from localStorage
const savedTheme = localStorage.getItem("quizWebsiteTheme");

// Apply selected theme
function applyTheme(theme) {

    if (theme === "system") {
        document.documentElement.setAttribute("data-theme", "system");
    } 
    else {
        document.documentElement.setAttribute("data-theme", theme);
    }

}

// Load saved theme or use Default Mode
const currentTheme = savedTheme || "system";

applyTheme(currentTheme);

// Show current theme in selector
if (themeSelector) {
    themeSelector.value = currentTheme;

    // Change theme when user selects an option
    themeSelector.addEventListener("change", function() {

        const selectedTheme = themeSelector.value;

        // Save selected theme
        localStorage.setItem("quizWebsiteTheme", selectedTheme);

        // Apply theme
        applyTheme(selectedTheme);

    });
}
