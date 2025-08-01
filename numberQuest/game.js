let secret, min=1, max=100, attempts, maxAttempts=10, wins=0, losses=0, timeLimit=30, timerInterval, currDiff="medium";
const guessInput = document.getElementById('guess');
const status = document.getElementById('status');
const hint = document.getElementById('hint');
const feedbackBar = document.getElementById('feedback-bar');
const attemptsSpan = document.getElementById('attempts');
const timerElem = document.getElementById('timer');

function setRange() {
  min = parseInt(document.getElementById('range-min').value);
  max = parseInt(document.getElementById('range-max').value);
  if (max <= min) max = min + 1;
  resetGame();
}
function setDifficulty(diff) {
  currDiff = diff;
  maxAttempts = {easy:15, medium:10, hard:5}[diff];
  timeLimit = {easy:60, medium:30, hard:15}[diff];
  resetGame();
}
function setTheme(theme) {
  document.body.setAttribute("data-theme", theme);
}
function resetGame() {
  secret = Math.floor(Math.random()*(max-min+1)) + min;
  attempts = maxAttempts;
  status.textContent = '';
  hint.textContent = '';
  guessInput.value = '';
  feedbackBar.style.width = "0";
  attemptsSpan.textContent = attempts;
  clearInterval(timerInterval);
  startTimer();
}
function startTimer() {
  let t = timeLimit;
  timerElem.textContent = "Time: " + t + "s";
  timerInterval = setInterval(() => {
    t--;
    timerElem.textContent = "Time: " + t + "s";
    if (t <= 0) {
      clearInterval(timerInterval);
      endGame(false, true);
    }
  }, 1000);
}
function checkGuess() {
  const guess = parseInt(guessInput.value);
  if (isNaN(guess) || guess < min || guess > max) {
    status.textContent = "Guess within " + min + " and " + max + "!";
    return;
  }
  if (guess === secret) {
    endGame(true);
    return;
  }
  attempts--;
  attemptsSpan.textContent = attempts;
  feedback(guess);
  if (attempts===0) endGame(false, false);
  if (attempts % 3 === 0 && guess !== secret) showHint();
}
function feedback(guess) {
  let dist = Math.abs(secret - guess);
  let width = 100 - Math.min(dist*100/Math.abs(max-min), 100);
  feedbackBar.style.width = width + "%";
  if (dist >= Math.abs(max-min)*0.5) {
    status.textContent = "You're ice cold!";
  } else if (dist >= Math.abs(max-min)*0.25) {
    status.textContent = "Getting warmer...";
  } else {
    status.textContent = "On fire! Just one away!";
  }
}
function showHint() {
  hint.textContent = (secret%2 === 0 ? "It's even" : "It's odd") + ", " + (secret>(max+min)/2 ? "greater" : "less") + " than " + Math.floor((max+min)/2);
}
function endGame(win, timeRanOut) {
  clearInterval(timerInterval);
  if (win) {
    status.textContent = "🎉 Correct! You won!";
    wins++;
    confettiEffect();
  } else if (timeRanOut) {
    status.textContent = "⏰ Time's up! The number was " + secret;
    losses++;
  } else {
    status.textContent = "💔 Out of attempts! The number was " + secret;
    losses++;
  }
  document.getElementById('wins').textContent = wins;
  document.getElementById('losses').textContent = losses;
}
function confettiEffect() {
  // (You can implement a real confetti animation here with canvas or a library.)
  status.innerHTML += " <span style='color:#fc0;'>✨✨✨</span>";
}
function shareScore() {
  alert("I scored " + wins + " wins in Number Quest! Can you beat my record?");
}
document.getElementById('set-range').onclick = setRange;
document.getElementById('guess-btn').onclick = checkGuess;
document.getElementById('reset-btn').onclick = resetGame;
document.getElementById('show-number').onclick = () => {
  alert("The secret number was: " + secret);
};
window.onload = () => { resetGame(); };

guessInput.addEventListener("keyup", e=>{
  if (e.key==='Enter') checkGuess();
});
