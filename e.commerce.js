document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const message = document.getElementById("formMessage");

  if (username.length < 3) {
    message.textContent = "Username must be at least 3 characters.";
    return;
  }

  if (!email.includes("@")) {
    message.textContent = "Please enter a valid email.";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    return;
  }

  message.textContent = "Registration successful!";
});