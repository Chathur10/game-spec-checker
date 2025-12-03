// Simple local "database" of games and their minimum specs
const GAME_DATA = [
  {
    name: "GTA V",
    genre: "Action · Open World",
    year: 2015,
    specs: {
      OS: "Windows 7 64-bit",
      CPU: "Intel Core 2 Quad Q6600 / AMD Phenom 9850",
      RAM: "4 GB",
      GPU: "NVIDIA 9800 GT 1 GB / AMD HD 4870 1 GB",
      Storage: "72 GB available space"
    }
  },
  {
    name: "Cyberpunk 2077",
    genre: "RPG · Open World",
    year: 2020,
    specs: {
      OS: "Windows 10 64-bit",
      CPU: "Intel Core i5-3570K / AMD FX-8310",
      RAM: "8 GB",
      GPU: "NVIDIA GTX 970 / AMD R9 290",
      Storage: "70 GB SSD"
    }
  },
  {
    name: "Valorant",
    genre: "FPS · Competitive",
    year: 2020,
    specs: {
      OS: "Windows 7/8/10 64-bit",
      CPU: "Intel Core 2 Duo E8400",
      RAM: "4 GB",
      GPU: "Intel HD 4000",
      Storage: "20 GB available space"
    }
  },
  {
    name: "Fortnite",
    genre: "Battle Royale",
    year: 2017,
    specs: {
      OS: "Windows 10 64-bit",
      CPU: "Core i3-3225",
      RAM: "8 GB",
      GPU: "Intel HD 4000 / AMD Radeon Vega 8",
      Storage: "30 GB"
    }
  },
  {
    name: "CS2 (Counter-Strike 2)",
    genre: "FPS · Competitive",
    year: 2023,
    specs: {
      OS: "Windows 10 64-bit",
      CPU: "4-core CPU",
      RAM: "8 GB",
      GPU: "DirectX 11 compatible GPU",
      Storage: "85 GB"
    }
  }
];

// DOM elements
const gameSelect = document.getElementById("game-select");
const gameInput = document.getElementById("game-input");
const searchBtn = document.getElementById("search-btn");

const statusBar = document.getElementById("status-bar");
const statusText = document.getElementById("status-text");

const resultBlock = document.getElementById("result");
const emptyBlock = document.getElementById("empty");
const gameNameEl = document.getElementById("game-name");
const gameMetaEl = document.getElementById("game-meta");
const gameNoteEl = document.getElementById("game-note");
const specListEl = document.getElementById("spec-list");

// Populate dropdown with games
function populateSelect() {
  GAME_DATA.forEach((game, index) => {
    const opt = document.createElement("option");
    opt.value = index.toString();
    opt.textContent = game.name;
    gameSelect.appendChild(opt);
  });
}

// Helpers
function setStatus(type, message) {
  statusBar.classList.remove("status-neutral", "status-success", "status-error");
  if (type === "success") statusBar.classList.add("status-success");
  else if (type === "error") statusBar.classList.add("status-error");
  else statusBar.classList.add("status-neutral");
  statusText.textContent = message;
}

function showResult(game) {
  if (!game) return;
  resultBlock.classList.remove("hidden");
  emptyBlock.classList.add("hidden");

  gameNameEl.textContent = game.name;
  gameMetaEl.textContent = `${game.genre} · ${game.year}`;
  gameNoteEl.textContent =
    "Data source: demo only (approximate minimum PC specs).";

  specListEl.innerHTML = "";
  Object.entries(game.specs).forEach(([label, value]) => {
    const li = document.createElement("li");

    const spanLabel = document.createElement("span");
    spanLabel.className = "spec-label";
    spanLabel.textContent = label;

    const spanValue = document.createElement("span");
    spanValue.className = "spec-value";
    spanValue.textContent = value;

    li.appendChild(spanLabel);
    li.appendChild(spanValue);
    specListEl.appendChild(li);
  });

  setStatus("success", `Showing minimum requirements for “${game.name}”`);
}

function findGameByName(query) {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  // Exact match by name
  let game =
    GAME_DATA.find((g) => g.name.toLowerCase() === q) ||
    // Contains match
    GAME_DATA.find((g) => g.name.toLowerCase().includes(q));

  return game || null;
}

// Event handlers
gameSelect.addEventListener("change", () => {
  const value = gameSelect.value;
  if (value === "") {
    setStatus("neutral", "Waiting for a game…");
    resultBlock.classList.add("hidden");
    emptyBlock.classList.remove("hidden");
    return;
  }
  const index = parseInt(value, 10);
  const game = GAME_DATA[index];
  showResult(game);
  gameInput.value = "";
});

searchBtn.addEventListener("click", () => {
  const query = gameInput.value;
  if (!query.trim()) {
    setStatus("error", "Please type a game name to search.");
    return;
  }
  const game = findGameByName(query);
  if (!game) {
    setStatus("error", `No data found for “${query.trim()}” in this demo.`);
    resultBlock.classList.add("hidden");
    emptyBlock.classList.remove("hidden");
    return;
  }
  // Reset select to match found game
  const index = GAME_DATA.indexOf(game);
  gameSelect.value = index.toString();
  showResult(game);
});

// Allow Enter key inside input
gameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    searchBtn.click();
  }
});

// Initial setup
populateSelect();
setStatus("neutral", "Waiting for a game…");
