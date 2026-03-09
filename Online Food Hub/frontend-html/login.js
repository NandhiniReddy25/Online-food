const form = document.getElementById("authForm");
const toggleLink = document.getElementById("toggleLink");
const formTitle = document.getElementById("formTitle");
const toggleText = document.getElementById("toggleText");

let isLogin = true; // toggles between login and signup

toggleLink.addEventListener("click", e => {
  e.preventDefault();
  isLogin = !isLogin;
  formTitle.textContent = isLogin ? "Login" : "Sign Up";
  toggleText.innerHTML = isLogin
    ? `Don’t have an account? <a href="#" id="toggleLink">Sign Up</a>`
    : `Already have an account? <a href="#" id="toggleLink">Login</a>`;
  document.getElementById("toggleLink").addEventListener("click", e => {
    e.preventDefault();
    toggleLink.click();
  });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Store or check in localStorage (demo only!)
  let users = JSON.parse(localStorage.getItem("users") || "[]");

  if (isLogin) {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem("loggedInUser", username);
      window.location.href = "home.html"; // redirect to home page
    } else {
      alert("Invalid credentials!");
    }
  } else {
    if (users.find(u => u.username === username)) {
      alert("Username already exists!");
    } else {
      users.push({ username, password });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Sign Up successful! Please login.");
      isLogin = true;
      formTitle.textContent = "Login";
    }
  }
  localStorage.setItem("loggedInUser", "YourUserName");
window.location.href = "home.html"; // or this file’s name

});
