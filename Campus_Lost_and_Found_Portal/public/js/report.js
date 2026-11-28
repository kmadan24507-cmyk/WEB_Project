import { sendRequest } from "./api.js";

const reportForm = document.getElementById("reportForm");
const reportMessage = document.getElementById("reportMessage");

reportForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(reportForm);
  const data = Object.fromEntries(formData.entries());

  try {
    const result = await sendRequest("/items", "POST", data);
    reportMessage.textContent = result.message;
    reportForm.reset();
    document.dispatchEvent(new Event("itemsChanged"));
  } catch (error) {
    reportMessage.textContent = error.message;
  }
});
