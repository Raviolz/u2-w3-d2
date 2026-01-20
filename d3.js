//prendo
// Se non esiste, iniziamo da 0.
//  parseInt perché i valori nel Storage sono sempre stringhe.
let counter = sessionStorage.getItem("contatore-tempo") ? parseInt(sessionStorage.getItem("contatore-tempo")) : 0;

const display = document.getElementById("timer-display");

display.innerText = counter;

setInterval(function () {
  //incremento
  counter++;
  //aggiorno html
  display.innerText = counter;

  // salvo
  sessionStorage.setItem("contatore-tempo", counter);
}, 1000);
