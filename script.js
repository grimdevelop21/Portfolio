
// =================================
// AUSTIN GRIM PORTFOLIO
// DARK / LIGHT MODE
// =================================

const themeToggle = document.getElementById("theme-toggle");

// Load previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme when website loads
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update toggle button
function updateThemeButton() {

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeToggle.textContent = "☀️";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {
        themeToggle.textContent = "🌙";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }
}

// Set initial button appearance
updateThemeButton();

// Handle theme switching
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    // Save visitor's preference
    localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
    );

    // Update button icon
    updateThemeButton();

});
