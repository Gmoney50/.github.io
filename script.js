const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

const namePattern = /^[A-Za-z][A-Za-z' -]{1,49}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();
  const message = form.elements["message"].value.trim();
  const problems = [];

  if (!namePattern.test(name)) {
    problems.push("Please enter a valid name (letters only).");
  }
  if (!emailPattern.test(email)) {
    problems.push("Please enter a valid email address, like name@example.com");
  }
  if (message.length < 10) {
    problems.push("Your message should be at least 10 characters");
  }

  if (problems.length > 0) {
    status.textContent = problems.join(" ");
    status.className = "error";
    return;
  }

  status.textContent = "Thanks, " + name + "! Your message has been received.";
  status.className = "success";
  form.reset();
});