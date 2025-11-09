// --- DOM Elements ---
const wordDisplay = document.getElementById('word-display');
const wrongLettersEl = document.getElementById('wrong-letters');
const keyboard = document.getElementById('keyboard');
const hangmanParts = document.querySelectorAll('.hangman-part');
const modal = document.getElementById('game-over-modal');
const modalMessage = document.getElementById('modal-message');
const correctWordEl = document.getElementById('correct-word');
const playAgainBtn = document.getElementById('play-again-btn');

// --- Game Data ---
const words = ['javascript', 'hangman', 'developer', 'coding', 'interface', 'frontend'];
const MAX_WRONG_GUESSES = 6;

// --- Game State ---
let selectedWord;
let correctLetters = [];
let wrongLetters = [];

// --- Functions ---
function startGame() {
    // Reset state
    correctLetters = [];
    wrongLetters = [];
    
    // Select a new random word
    selectedWord = words[Math.floor(Math.random() * words.length)];
    
    // Reset UI
    displayWord();
    updateWrongLettersDisplay();
    resetHangman();
    resetKeyboard();
    modal.classList.add('hidden');
}

function displayWord() {
    wordDisplay.innerHTML = selectedWord
        .split('')
        .map(letter => `<div class="letter-box">${correctLetters.includes(letter) ? letter : ''}</div>`)
        .join('');
    
    // Check for win
    const innerWord = wordDisplay.innerText.replace(/\n/g, '');
    if (innerWord === selectedWord) {
        showModal(true);
    }
}

function updateWrongLettersDisplay() {
    wrongLettersEl.textContent = wrongLetters.join(', ');
    
    // Draw hangman part for each wrong guess
    hangmanParts.forEach((part, index) => {
        part.style.visibility = index < wrongLetters.length ? 'visible' : 'hidden';
    });
    
    // Check for loss
    if (wrongLetters.length === MAX_WRONG_GUESSES) {
        showModal(false);
    }
}

function handleGuess(letter) {
    if (selectedWord.includes(letter)) {
        if (!correctLetters.includes(letter)) {
            correctLetters.push(letter);
            displayWord();
        }
    } else {
        if (!wrongLetters.includes(letter)) {
            wrongLetters.push(letter);
            updateWrongLettersDisplay();
        }
    }
}

function showModal(isWin) {
    modalMessage.textContent = isWin ? 'Congratulations! You Won!' : 'You Lost. Better luck next time!';
    correctWordEl.textContent = selectedWord;
    modal.classList.remove('hidden');
}

function createKeyboard() {
    for (let i = 97; i <= 122; i++) { // a-z ASCII codes
        const letter = String.fromCharCode(i);
        const button = document.createElement('button');
        button.className = 'key';
        button.textContent = letter;
        button.addEventListener('click', () => {
            button.disabled = true;
            handleGuess(letter);
        });
        keyboard.appendChild(button);
    }
}

function resetKeyboard() {
    keyboard.querySelectorAll('.key').forEach(key => key.disabled = false);
}

function resetHangman() {
    hangmanParts.forEach(part => part.style.visibility = 'hidden');
}

// --- Event Listeners ---
playAgainBtn.addEventListener('click', startGame);

// --- Initial Setup ---
createKeyboard();
startGame();