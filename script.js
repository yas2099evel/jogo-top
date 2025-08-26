// Seletores principais
const startButton = document.getElementById('start-button');
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const gameContainer = document.getElementById('game');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');

// Variáveis do jogo
const cards = [
  '🍎', '🍌', '🍓', '🍇', '🍒', '🍍',
  '🥝', '🍉', '🍑', '🥥', '🍋', '🍊'
];
let shuffled = [];
let firstCard = null;
let lock = false;
let score = 0;
let timer = 0;
let timerInterval = null;

// Iniciar jogo
startButton.addEventListener('click', () => {
  startScreen.style.display = 'none';
  gameScreen.style.display = 'block';
  iniciarJogo();
});

// Função para iniciar o jogo
function iniciarJogo() {
  // Resetar tudo
  shuffled = [...cards, ...cards].sort(() => 0.5 - Math.random());
  gameContainer.innerHTML = '';
  firstCard = null;
  lock = false;
  score = 0;
  timer = 0;
  scoreDisplay.textContent = '0';
  timerDisplay.textContent = '0';

  // Iniciar cronômetro com limite de 3 minutos (180 segundos)
  timerInterval = setInterval(() => {
    timer++;
    timerDisplay.textContent = timer;

    if (timer >= 60) {
      clearInterval(timerInterval);
      lock = true; // Impede mais jogadas
      setTimeout(() => {
        alert('⏱️ Tempo esgotado! Tente novamente.');
        resetarJogo();
      }, 300);
    }
  }, 1000);

  // Criar as cartas
  shuffled.forEach((item, index) => {
    const card = document.createElement('button');
    card.textContent = '';
    card.dataset.value = item;
    card.dataset.index = index;

    card.addEventListener('click', () => {
      if (lock || card.textContent !== '') return;

      card.textContent = card.dataset.value;

      if (!firstCard) {
        firstCard = card;
      } else {
        if (
          firstCard.dataset.value === card.dataset.value &&
          firstCard !== card
        ) {
          // Par encontrado
          firstCard = null;
          score++;
          scoreDisplay.textContent = score;

          if (score === cards.length) {
            clearInterval(timerInterval);
            setTimeout(() => {
              alert(`🎉 Parabéns! Você venceu em ${timer} segundos.`);
              resetarJogo();
            }, 300);
          }
        } else {
          lock = true;
          setTimeout(() => {
            firstCard.textContent = '';
            card.textContent = '';
            firstCard = null;
            lock = false;
          }, 1000);
        }
      }
    });

    gameContainer.appendChild(card);
  });
}

// Função para resetar o jogo
function resetarJogo() {
  gameScreen.style.display = 'none';
  startScreen.style.display = 'block';
  clearInterval(timerInterval);
}
