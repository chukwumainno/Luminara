// ============================
// Signup Form Script (Async/Await)
// ============================

// API endpoint (replace with your real backend)
const API_URL = "http://localhost:3000/users";

// Select form and button
const form = document.querySelector("form");
const submitBtn = form.querySelector(".submit");

// Utility function to show messages
function showMessage(message, type = "info") {
  const existing = document.querySelector(".message");
  if (existing) existing.remove();

  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = message;

  div.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 5px;
    color: white;
    font-weight: bold;
    z-index: 1000;
    background-color: ${type === "error" ? "#dc3545" : "#28a745"};
  `;

  document.body.appendChild(div);
  setTimeout(() => div.remove(), 4000);
}

// Form validation function
function validateForm(name, email, password) {
  if (name.trim().length < 3) {
    showMessage("Full name must be at least 3 characters", "error");
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showMessage("Enter a valid email address", "error");
    return false;
  }

  if (password.length < 6) {
    showMessage("Password must be at least 6 characters", "error");
    return false;
  }

  if (!/\d/.test(password)) {
    showMessage("Password must contain at least one number", "error");
    return false;
  }

  return true;
}

// Fetch existing users
async function getUsers() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

// Async function to create user
async function createUser(userData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!response.ok) throw new Error("Failed to create user");

  return response.json();
}

// Form submit handler
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = form.querySelector("#name").value;
  const email = form.querySelector("#email").value;
  const password = form.querySelector("#password").value;

  if (!validateForm(name, email, password)) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "Processing...";

  try {
    // Check if user exists
    const users = await getUsers();
    const userExists = users.some((user) => user.email === email);

    if (userExists) {
      showMessage("User already exists. Please login.", "error");
      return;
    }

    const user = { name, email, password };
    const result = await createUser(user);

    console.log("Created user:", result);
    showMessage(
      "Account created successfully! Redirecting to login...",
      "success"
    );
    form.reset();

    setTimeout(() => {
      window.location.href = "./login.html";
    }, 2000);
  } catch (err) {
    console.error(err);
    showMessage("Error creating account", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign up";
  }
});
