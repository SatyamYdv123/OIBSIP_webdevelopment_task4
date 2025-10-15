function showLogin() {
  document.getElementById("register-container").style.display = "none";
  document.getElementById("login-container").style.display = "block";
  document.getElementById("secured-container").style.display = "none";
  document.getElementById("register-message").textContent = "";
}
function showRegister() {
  document.getElementById("register-container").style.display = "block";
  document.getElementById("login-container").style.display = "none";
  document.getElementById("secured-container").style.display = "none";
  document.getElementById("login-message").textContent = "";
}
function register() {
  const username = document.getElementById("reg-username").value.trim();
  const password = document.getElementById("reg-password").value;
  const message = document.getElementById("register-message");
  if (!username || !password) {
    message.textContent = "Please enter username and password.";
    return;
  }
  if (localStorage.getItem("user_" + username)) {
    message.textContent = "Username already exists.";
    return;
  }
  localStorage.setItem("user_" + username, password);
  message.textContent = "Registration successful! You can now login.";
  document.getElementById("reg-username").value = "";
  document.getElementById("reg-password").value = "";
}
function login() {
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;
  const message = document.getElementById("login-message");
  const storedPassword = localStorage.getItem("user_" + username);
  if (!username || !password) {
    message.textContent = "Please enter username and password.";
    return;
  }
  if (storedPassword && storedPassword === password) {
    message.textContent = "";
    document.getElementById("login-container").style.display = "none";
    document.getElementById("secured-container").style.display = "block";
  } else {
    message.textContent = "Invalid username or password.";
  }
}
function logout() {
  document.getElementById("login-container").style.display = "block";
  document.getElementById("secured-container").style.display = "none";
  document.getElementById("login-username").value = "";
  document.getElementById("login-password").value = "";
  document.getElementById("login-message").textContent = "";
}
// Show register section by default
showRegister();
