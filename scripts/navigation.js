// Store the hamburger button and the nav bar
const hamButton = document.querySelector("#hamburger");
const mainNav = document.querySelector("#navbar");

// When the hamburger is clicked, toggle the show class on both
hamButton.addEventListener("click", () => {
  mainNav.classList.toggle("show");
  hamButton.classList.toggle("show");
});
