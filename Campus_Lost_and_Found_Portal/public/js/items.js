import { sendRequest } from "./api.js";

const itemsList = document.getElementById("itemsList");
const itemsMessage = document.getElementById("itemsMessage");

export async function loadItems() {
  try {
    const keyword = document.getElementById("keyword").value;
    const category = document.getElementById("categoryFilter").value;
    const location = document.getElementById("locationFilter").value;
    const type = document.getElementById("typeFilter").value;
    const sort = document.getElementById("sortFilter").value;

    const params = new URLSearchParams();
    if (keyword) params.append("keyword", keyword);
    if (category) params.append("category", category.trim());
    if (location) params.append("location", location);
    if (type) params.append("type", type);
    if (sort) params.append("sort", sort);

    const items = await sendRequest("/items?" + params.toString());
    itemsList.innerHTML = "";

    if (items.length === 0) {
      itemsMessage.textContent = "No items found.";
      return;
    }

    itemsMessage.textContent = items.length + " item(s) found.";

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "item-card";

      const image = item.imageUrl
        ? `<img src="${escapeText(item.imageUrl)}" alt="Item image">`
        : "";

      card.innerHTML = `
        ${image}
        <h3>${escapeText(item.itemName)}</h3>
        <span class="tag">${escapeText(item.listingType)}</span>
        <span class="tag">${escapeText(item.category)}</span>
        <p>${escapeText(item.description)}</p>
        <p><strong>Location:</strong> ${escapeText(item.location)}</p>
        <p><strong>Date:</strong> ${new Date(item.itemDate).toLocaleDateString()}</p>
        <p><strong>Status:</strong> ${escapeText(item.status)}</p>
        <p><strong>Reported by:</strong> ${escapeText(item.owner ? item.owner.name : "User")}</p>
        ${item.status === "open" ? `<button class="claim-button" data-id="${item._id}">Submit Claim</button>` : ""}
      `;
      itemsList.appendChild(card);
    });

    document.querySelectorAll(".claim-button").forEach((button) => {
      button.addEventListener("click", async () => {
        const message = prompt("Write a short message to prove this item belongs to you:");
        if (!message) return;
        try {
          await sendRequest("/claims", "POST", { itemId: button.dataset.id, message });
          alert("Claim submitted successfully.");
        } catch (error) {
          alert(error.message);
        }
      });
    });
  } catch (error) {
    itemsMessage.textContent = error.message;
  }
}

function escapeText(value) {
  return String(value || "").replace(/[&<>"']/g, (character) => {
    const characters = {
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    };
    return characters[character];
  });
}
