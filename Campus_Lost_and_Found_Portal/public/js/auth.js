import { sendRequest } from "./api.js";

const accountMessage = document.getElementById("accountMessage");

document.getElementById("registerForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());

  try {
    const result = await sendRequest("/auth/register", "POST", data);
    accountMessage.textContent = result.message;
    event.target.reset();
  } catch (error) {
    accountMessage.textContent = error.message;
  }
});

document.getElementById("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());

  try {
    const result = await sendRequest("/auth/login", "POST", data);
    accountMessage.textContent = "Welcome, " + result.user.name;
    event.target.reset();
  } catch (error) {
    accountMessage.textContent = error.message;
  }
});

document.getElementById("logoutButton").addEventListener("click", async () => {
  try {
    const result = await sendRequest("/auth/logout", "POST");
    accountMessage.textContent = result.message;
  } catch (error) {
    accountMessage.textContent = error.message;
  }
});
