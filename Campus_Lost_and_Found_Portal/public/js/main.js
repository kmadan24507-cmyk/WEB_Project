import { loadItems } from "./items.js";
import "./auth.js";
import "./report.js";
import "./dashboard.js";
import "./admin.js";

document.getElementById("searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  loadItems();
});

document.addEventListener("itemsChanged", loadItems);

loadItems();
