const LOCALSTORAGE_KEY = "user-name";

// Riferimenti agli elementi
const nameInput = document.getElementById("text-box");
const display = document.getElementById("saved-name-display");
const saveBtn = document.getElementById("save");
const removeBtn = document.getElementById("load");

// Funzione per aggiornare il testo mostrato sopra l'input
const updateDisplay = function () {
  const savedName = localStorage.getItem(LOCALSTORAGE_KEY);
  if (savedName !== null) {
    display.innerText = savedName;
  } else {
    display.innerText = "Nessun nome salvato";
  }
};

// --- SALVARE ---
saveBtn.addEventListener("click", function () {
  const nomeDaSalvare = nameInput.value;
  localStorage.setItem(LOCALSTORAGE_KEY, nomeDaSalvare);
  updateDisplay(); // Aggiorno subito la scritta sopra
  nameInput.value = ""; // Pulisco il campo
});

// --- RIMUOVERE ---
removeBtn.addEventListener("click", function () {
  localStorage.removeItem(LOCALSTORAGE_KEY);
  updateDisplay(); // Aggiorno subito la scritta sopra
});
