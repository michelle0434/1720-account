// References to the sign up section and its button
const signup = document.querySelector("#signup");
const signupButton = document.querySelector("#signup input[type='submit']");

// References to the profile display section, its empty div and its button
const display = document.querySelector("#display");
const details = document.querySelector("#display div");
const deleteButton = document.querySelector("#display button");

// The switcheroo: show the form OR the profile, never both
const myAccount = localStorage.getItem("ly-name");

if (myAccount === null) {
  signup.classList.remove("hide");
  display.classList.add("hide");
} else {
  signup.classList.add("hide");
  display.classList.remove("hide");

  // Show the saved profile
  details.innerHTML = `
    <h3>Full Name</h3>
    <p>${localStorage.getItem("ly-name")}</p>
    <h3>Email</h3>
    <p>${localStorage.getItem("ly-email")}</p>
    <h3>Phone</h3>
    <p>${localStorage.getItem("ly-phone")}</p>
  `;
}

signupButton.addEventListener("click", createProfile);
deleteButton.addEventListener("click", deleteProfile);

// Save the form values, but only when all three are filled in
function createProfile() {
  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const phone = document.querySelector("#phone");

  if (name.value && email.value && phone.value) {
    localStorage.setItem("ly-name", name.value);
    localStorage.setItem("ly-email", email.value);
    localStorage.setItem("ly-phone", phone.value);
  }
}

// Remove the profile and reload the page so the form shows again
function deleteProfile() {
  localStorage.removeItem("ly-name");
  localStorage.removeItem("ly-email");
  localStorage.removeItem("ly-phone");
  location.reload();
}
