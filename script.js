// ========== Game Logic (from original code) ==========

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function getResult(user, computer) {
    if (user === computer) {
        return "It's a tie!";
    }
    if (
        (user === 'rock' && computer === 'scissors') ||
        (user === 'paper' && computer === 'rock') ||
        (user === 'scissors' && computer === 'paper')
    ) {
        return "You win!";
    } else {
        return "You lose!";
    }
}

let scores = {
    user: 0,
    computer: 0
};

let roundCount = 1;
const MAX_ATTEMPTS = 9;

function playGame(userChoice) {
    if (roundCount > MAX_ATTEMPTS) {
        return;
    }
    const computerChoice = getComputerChoice();
    const outcome = getResult(userChoice, computerChoice);

    if (outcome === "You win!") {
        scores.user++;
    } else if (outcome === "You lose!") {
        scores.computer++;
    }

    // Update DOM elements (preserving original IDs)
    const userChoiceEl = document.getElementById('user-choice');
    const computerChoiceEl = document.getElementById('computer-choice');
    const outcomeEl = document.getElementById('outcome');
    const userScoreEl = document.getElementById('user-score');
    const computerScoreEl = document.getElementById('computer-score');

    if (userChoiceEl) userChoiceEl.innerText = `Your Choice: ${userChoice}`;
    if (computerChoiceEl) computerChoiceEl.innerText = `Computer Choice: ${computerChoice}`;
    if (outcomeEl) {
        outcomeEl.innerText = `Outcome: ${outcome}`;
        outcomeEl.className = '';
        if (outcome === "You win!") outcomeEl.classList.add('win');
        else if (outcome === "You lose!") outcomeEl.classList.add('lose');
        else outcomeEl.classList.add('tie');
    }
    if (userScoreEl) userScoreEl.innerText = scores.user;
    if (computerScoreEl) computerScoreEl.innerText = scores.computer;

    // Update round number (shows current round / max)
    const roundNumEl = document.getElementById('round-number');
    if (roundNumEl) roundNumEl.innerText = `${roundCount} / ${MAX_ATTEMPTS}`;

    // Add round to history list
    const roundsList = document.getElementById('rounds-list');
    if (roundsList) {
        const statusClass = outcome === "You win!" ? 'win' : outcome === "You lose!" ? 'lose' : 'tie';
        const statusChar = outcome === "You win!" ? 'W' : outcome === "You lose!" ? 'L' : 'T';
        const roundItem = document.createElement('div');
        roundItem.className = 'round-item';
        roundItem.innerHTML = `
            <span class="status ${statusClass}">${statusChar}</span>
            <span class="detail">R${roundCount}</span>
            <span class="detail">${userChoice} vs ${computerChoice}</span>
        `;
        roundsList.insertBefore(roundItem, roundsList.firstChild);
    }

    // Highlight selected choice button
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.choice === userChoice);
    });

    roundCount++;

    // After 9 attempts, disable choices and start new game
    if (roundCount > MAX_ATTEMPTS) {
        document.querySelectorAll('.choice-btn').forEach(btn => btn.disabled = true);
        if (outcomeEl) outcomeEl.innerText = `Game Over! Final: You ${scores.user} - CPU ${scores.computer}. New game!`;
        setTimeout(() => {
            resetGame();
            const el = document.getElementById('outcome');
            if (el) el.innerText = "New game! Pick your move.";
        }, 1500);
    }
}

function resetGame() {
    scores.user = 0;
    scores.computer = 0;
    roundCount = 1;

    const userScoreEl = document.getElementById('user-score');
    const computerScoreEl = document.getElementById('computer-score');
    const outcomeEl = document.getElementById('outcome');
    const userChoiceEl = document.getElementById('user-choice');
    const computerChoiceEl = document.getElementById('computer-choice');
    const roundNumEl = document.getElementById('round-number');
    const roundsList = document.getElementById('rounds-list');

    if (userScoreEl) userScoreEl.innerText = 0;
    if (computerScoreEl) computerScoreEl.innerText = 0;
    if (outcomeEl) {
        outcomeEl.innerText = "Game Reset!";
        outcomeEl.className = '';
    }
    if (userChoiceEl) userChoiceEl.innerText = "Your Choice: —";
    if (computerChoiceEl) computerChoiceEl.innerText = "Computer Choice: —";
    if (roundNumEl) roundNumEl.innerText = `1 / ${MAX_ATTEMPTS}`;
    if (roundsList) roundsList.innerHTML = '';

    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.classList.remove('selected');
        btn.disabled = false;
    });
}

// ========== Tab Switching (Game page) ==========

document.addEventListener('DOMContentLoaded', function () {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.tab + '-tab';
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const target = document.getElementById(targetId);
            if (target) target.classList.add('active');
        });
    });
});
