import { sendRequest } from "./api.js";

const adminContent = document.getElementById("adminContent");

document.getElementById("loadAdmin").addEventListener("click", async () => {
  try {
    const summary = await sendRequest("/admin/summary");
    adminContent.innerHTML = `
      <div class="dashboard-card">
        <p>Total users: ${summary.totalUsers}</p>
        <p>Total items: ${summary.totalItems}</p>
        <p>Lost items: ${summary.lostItems}</p>
        <p>Found items: ${summary.foundItems}</p>
        <p>Pending claims: ${summary.pendingClaims}</p>
      </div>`;
  } catch (error) {
    adminContent.textContent = error.message;
  }
});
