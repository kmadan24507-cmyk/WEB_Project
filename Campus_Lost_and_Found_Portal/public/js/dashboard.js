import { sendRequest } from "./api.js";

const dashboardContent = document.getElementById("dashboardContent");

document.getElementById("loadDashboard").addEventListener("click", async () => {
  try {
    const data = await sendRequest("/auth/dashboard");
    dashboardContent.innerHTML = "<h3>My Reports</h3>";

    if (data.items.length === 0) dashboardContent.innerHTML += "<p>No reports yet.</p>";
    data.items.forEach((item) => {
      dashboardContent.innerHTML += `
        <div class="dashboard-card">
          <strong>${safe(item.itemName)}</strong> - ${safe(item.listingType)}
          <p>${safe(item.location)} | ${safe(item.status)}</p>
          <button class="delete-item" data-id="${item._id}">Delete report</button>
        </div>`;
    });

    dashboardContent.innerHTML += "<h3>My Claims</h3>";
    if (data.claims.length === 0) dashboardContent.innerHTML += "<p>No claims yet.</p>";
    data.claims.forEach((claim) => {
      dashboardContent.innerHTML += `
        <div class="dashboard-card">
          <strong>${claim.item ? safe(claim.item.itemName) : "Item removed"}</strong>
          <p>Claim status: ${safe(claim.status)}</p>
        </div>`;
    });

    document.querySelectorAll(".delete-item").forEach((button) => {
      button.addEventListener("click", async () => {
        if (!confirm("Delete this report?")) return;
        try {
          await sendRequest("/items/" + button.dataset.id, "DELETE");
          document.getElementById("loadDashboard").click();
          alert("Report deleted.");
        } catch (error) {
          alert(error.message);
        }
      });
    });
  } catch (error) {
    dashboardContent.textContent = error.message;
  }
});

function safe(value) {
  return String(value || "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[c]));
}
