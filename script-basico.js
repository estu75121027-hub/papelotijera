const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const resultDisplay = document.getElementById('resultDisplay');
const scoreDisplay = document.getElementById('scoreDisplay');

let playerScore = 0;
let cpuScore = 0;
let playerChoice = '';
let cpuChoice = '';

const options = ['piedra', 'papel', 'tijera'];
const emojis = { piedra: '🗿', papel: '📄', tijera: '✂️' };

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00d4ff';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('PIEDRA - PAPEL - TIJERA', canvas.width/2, 50);

    ctx.font = '60px Arial';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(playerChoice || '❓', 150, 180);
    ctx.fillText('VS', 250, 160);
    ctx.fillText(cpuChoice || '❓', 350, 180);

    ctx.font = '16px Arial';
    ctx.fillStyle = '#00d4ff';
    ctx.fillText('TÚ', 150, 240);
    ctx.fillText('CPU', 350, 240);
}

function playGame(playerSelection) {
    const cpuSelection = options[Math.floor(Math.random() * options.length)];
    
    playerChoice = emojis[playerSelection];
    cpuChoice = emojis[cpuSelection];

    let result = '';
    if (playerSelection === cpuSelection) {
        result = '¡Empate! 🤝';
    } else if (
        (playerSelection === 'piedra' && cpuSelection === 'tijera') ||
        (playerSelection === 'papel' && cpuSelection === 'piedra') ||
        (playerSelection === 'tijera' && cpuSelection === 'papel')
    ) {
        result = '¡Ganaste! 🎉';
        playerScore++;
    } else {
        result = 'Perdiste 😢';
        cpuScore++;
    }

    resultDisplay.textContent = result;
    scoreDisplay.textContent = `Tú: ${playerScore} | CPU: ${cpuScore}`;
    drawGame();
}

drawGame();