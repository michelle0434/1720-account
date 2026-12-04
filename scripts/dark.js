// The dark mode button and the body tag
const darkButton = document.querySelector("#dark");
const darkElement = document.body;

// Use the saved theme when the page loads
if (localStorage.getItem("theme") === "dark") {
  darkElement.classList.add("dark");
}

// Toggle dark mode and remember the choice
darkButton.addEventListener("click", () => {
  const isDark = darkElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
