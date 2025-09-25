const MAX_ATTEMPTS = 5;
let secret = Math.floor(Math.random() * 100) + 1;
let attemptsLeft = MAX_ATTEMPTS;

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const resetBtn = document.getElementById('resetBtn');
const message = document.getElementById('message');
const attemptsLeftEl = document.getElementById('attemptsLeft');
const historyEl = document.getElementById('history');
document.getElementById('maxAttempts').textContent = MAX_ATTEMPTS;

function updateAttempts() { attemptsLeftEl.textContent = attemptsLeft; }

function endGame(win) {
  guessBtn.disabled = true;
  guessInput.disabled = true;
  message.textContent = win
    ? `Correct! The number was ${secret} 🎉`
    : `Game over — the number was ${secret}.`;
  message.style.color = win ? 'green' : 'red';
}

function addHistory(guess, result) {
  const row = document.createElement('div');
  row.textContent = `Guess ${MAX_ATTEMPTS - attemptsLeft}: ${guess} → ${result}`;
  historyEl.prepend(row);
}

guessBtn.addEventListener('click', () => {
  const val = Number(guessInput.value);
  if (!Number.isInteger(val) || val < 1 || val > 100) {
    message.textContent = 'Enter an integer between 1 and 100.';
    message.style.color = 'orange';
    return;
  }
  if (attemptsLeft <= 0) { endGame(false); return; }

  attemptsLeft--;
  updateAttempts();

  if (val === secret) {
    addHistory(val, 'Correct');
    endGame(true);
    return;
  }

  if (val < secret) {
    addHistory(val, 'Too low');
    message.textContent = 'Too low — try higher.';
  } else {
    addHistory(val, 'Too high');
    message.textContent = 'Too high — try lower.';
  }

  message.style.color = '#111';
  if (attemptsLeft === 0) endGame(false);
  else { guessInput.value = ''; guessInput.focus(); }
});

guessInput.addEventListener('keydown', e => { if (e.key === 'Enter') guessBtn.click(); });

resetBtn.addEventListener('click', () => {
  secret = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = MAX_ATTEMPTS;
  updateAttempts();
  guessBtn.disabled = false;
  guessInput.disabled = false;
  guessInput.value = '';
  message.textContent = '';
  historyEl.textContent = '';
  message.style.color = '';
  guessInput.focus();
});

updateAttempts();
guessInput.focus();
// console.log('Secret for dev:', secret);
