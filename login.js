// API endpoint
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

// Async function to fetch users
async function getUsers() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
  } catch (err) {
    showMessage("Error connecting to server", "error");
    console.error(err);
    return [];
  }
}

// Form submit handler
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = form.querySelector("#email").value.trim();
  const password = form.querySelector("#password").value.trim();

  if (!email || !password) {
    showMessage("Please enter email and password", "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Checking...";

  try {
    const users = await getUsers();
    console.log("Fetched users:", users);
    console.log("Email entered:", email);
    console.log("Password entered:", password);

    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    console.log("Matched user:", user);

    if (user) {
      showMessage(`Welcome ${user.name}! Redirecting...`, "success");

      // Save user info in localStorage
      localStorage.setItem("currentUser", JSON.stringify(user));

      setTimeout(() => {
        window.location.href = "./dashboard.html";
      }, 1500);
    } else {
      showMessage("Invalid email or password", "error");
    }
  } catch (err) {
    console.error(err);
    showMessage("Error logging in", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Login";
  }
});
