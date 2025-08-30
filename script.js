const grid = document.getElementById('grid');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const congratsMessage = document.getElementById('congrats');
const newGameBtn = document.getElementById('newGameBtn');

let cards = [];
let firstCard, secondCard;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let timer;
let seconds = 0;

const emojis = ['🍕', '🍔', '🍟', '🌮', '🍩', '🍓', '🍎', '🍇'];

function startGame() {
  clearInterval(timer);
  seconds = 0;
  timerDisplay.textContent = 'Time: 0s';
  moves = 0;
  matchedPairs = 0;
  lockBoard = false;
  firstCard = secondCard = null;
  movesDisplay.textContent = 'Moves: 0';
  congratsMessage.classList.add('hidden');

  const gameEmojis = [...emojis, ...emojis].sort(() => 0.5 - Math.random());

  grid.innerHTML = '';
  gameEmojis.forEach((emoji, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.emoji = emoji;

    card.innerHTML = `
      <div class="front"></div>
      <div class="back">${emoji}</div>
    `;

    card.addEventListener('click', flipCard);
    grid.appendChild(card);
  });

  cards = document.querySelectorAll('.card');

  timer = setInterval(() => {
    seconds++;
    timerDisplay.textContent = `Time: ${seconds}s`;
  }, 1000);
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add('flip');

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesDisplay.textContent = `Moves: ${moves}`;
  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;

  if (isMatch) {
    disableCards();
    matchedPairs++;
    if (matchedPairs === emojis.length) {
      clearInterval(timer);
      congratsMessage.classList.remove('hidden');
    }
  } else {
    unflipCards();
  }
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  resetBoard();
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove('flip');
    secondCard.classList.remove('flip');
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

newGameBtn.addEventListener('click', startGame);