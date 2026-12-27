const card = document.getElementById("character-card");
const characterName = document.getElementById("character-name");

const tabStatsBtn = document.getElementById("tab-stats-btn");
const tabInvBtn = document.getElementById("tab-inv-btn");
const statsBlock = document.getElementById("stats-block");
const inventoryBlock = document.getElementById("inventory-block");

const questCompleteBtn = document.getElementById("quest-complete-btn");
const xpCountEl = document.getElementById("xp-count");

const themeSelect = document.getElementById("theme-select");

const questNotifyBtn = document.getElementById("quest-notify-btn");
const modalOverlay = document.getElementById("modal-overlay");
const modalCloseBtn = document.getElementById("modal-close-btn");

let xp = 0;

tabStatsBtn.addEventListener("click", () => {
  statsBlock.classList.remove("hidden");
  inventoryBlock.classList.add("hidden");
});

tabInvBtn.addEventListener("click", () => {
  inventoryBlock.classList.remove("hidden");
  statsBlock.classList.add("hidden");
});

questCompleteBtn.addEventListener("click", () => {
  xp += 10;
  xpCountEl.textContent = xp;
});

themeSelect.addEventListener("change", () => {
  const selectedTheme = themeSelect.value;

  card.classList.remove("warrior", "mage", "rogue");
  card.classList.add(selectedTheme);

  if (selectedTheme === "warrior") {
    characterName.textContent = "Громила";
  } else if (selectedTheme === "mage") {
    characterName.textContent = "Магистр";
  } else if (selectedTheme === "rogue") {
    characterName.textContent = "Тень";
  }
});

questNotifyBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("hidden");
});

modalCloseBtn.addEventListener("click", () => {
  modalOverlay.classList.add("hidden");
});