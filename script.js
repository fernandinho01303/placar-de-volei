// Estado do jogo
let scoreLeft = 0;
let scoreRight = 0;
let gameActive = true;

// Elementos HTML
const leftDisplay = document.getElementById('score-left');
const rightDisplay = document.getElementById('score-right');

const leftZone = document.getElementById('left-side');
const rightZone = document.getElementById('right-side');

const inputLeft = document.getElementById('name-left');
const inputRight = document.getElementById('name-right');

const modal = document.getElementById('winner-modal');
const winnerMsg = document.getElementById('winner-message');
const restartBtn = document.getElementById('restart-btn');

const btnMinusLeft = document.getElementById('btn-minus-left');
const btnMinusRight = document.getElementById('btn-minus-right');

// Atualiza o HTML
function updateDisplay() {
    leftDisplay.textContent = scoreLeft;
    rightDisplay.textContent = scoreRight;
}

// Verifica vencedor (Pega o nome digitado no input)
function checkWinner() {
    if (scoreLeft >= 25) {
        let teamName = inputLeft.value || "Time Vermelho"; // Usa o nome digitado
        endGame(`${teamName} Venceu!`);
    } else if (scoreRight >= 25) {
        let teamName = inputRight.value || "Time Azul"; // Usa o nome digitado
        endGame(`${teamName} Venceu!`);
    }
}

function endGame(msg) {
    gameActive = false;
    winnerMsg.textContent = msg;
    modal.classList.remove('hidden');
}

// --- Eventos de Clique ---

// Lado Esquerdo
leftZone.addEventListener('click', () => {
    if (gameActive) {
        scoreLeft++;
        updateDisplay();
        checkWinner();
    }
});

// Lado Direito
rightZone.addEventListener('click', () => {
    if (gameActive) {
        scoreRight++;
        updateDisplay();
        checkWinner();
    }
});

// IMPEDE que clicar no NOME conte ponto
inputLeft.addEventListener('click', (e) => e.stopPropagation());
inputRight.addEventListener('click', (e) => e.stopPropagation());

// Botões de remover ponto (Impede propagação também)
btnMinusLeft.addEventListener('click', (e) => {
    e.stopPropagation();
    if (gameActive && scoreLeft > 0) {
        scoreLeft--;
        updateDisplay();
    }
});

btnMinusRight.addEventListener('click', (e) => {
    e.stopPropagation();
    if (gameActive && scoreRight > 0) {
        scoreRight--;
        updateDisplay();
    }
});

// Reiniciar
restartBtn.addEventListener('click', () => {
    scoreLeft = 0;
    scoreRight = 0;
    gameActive = true;
    updateDisplay();
    modal.classList.add('hidden');
});