
const themeToggle = document.getElementById("theme-toggle");

// Get the saved theme
const savedTheme = localStorage.getItem("theme");

// Apply the saved theme when the page opens
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

// Change the button icon
function updateThemeIcon() {
    if (document.body.classList.contains("light-mode")) {
        themeToggle.innerHTML = "☾";
    } else {
        themeToggle.innerHTML = "☀";
    }
}

// Show the correct icon when the page loads
updateThemeIcon();

// Change theme when clicking the button
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    // Save the selected theme
    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }

    // Update the button icon
    updateThemeIcon();

});
