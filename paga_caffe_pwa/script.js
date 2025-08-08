let secretNumber, minLimit, maxLimit;

function startGame() {
  const digits = parseInt(document.getElementById("digits").value);
  minLimit = 0;
  maxLimit = Math.pow(10, digits) - 1;
  secretNumber = Math.floor(Math.random() * (maxLimit - minLimit + 1)) + minLimit;

  document.getElementById("max").textContent = "Limite massimo: " + maxLimit;
  document.getElementById("min").textContent = "Limite minimo: " + minLimit;
  document.getElementById("game").style.display = "block";
  document.getElementById("message").textContent = "";
  document.getElementById("guess").value = "";
}

function makeGuess() {
  const guess = parseInt(document.getElementById("guess").value);
  if (isNaN(guess)) return;

  if (guess === secretNumber) {
    document.getElementById("message").textContent = "😅 Indovinato! Paga il caffè!";
  } else if (guess < secretNumber) {
    minLimit = guess;
    document.getElementById("min").textContent = "Limite minimo: " + minLimit;
    document.getElementById("message").textContent = "Il numero segreto è più alto!";
  } else {
    maxLimit = guess;
    document.getElementById("max").textContent = "Limite massimo: " + maxLimit;
    document.getElementById("message").textContent = "Il numero segreto è più basso!";
  }

  document.getElementById("guess").value = "";
}
