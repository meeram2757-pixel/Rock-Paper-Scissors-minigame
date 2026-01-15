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

function playGame(userChoice) {
    const computerChoice = getComputerChoice();
    const outcome = getResult(userChoice, computerChoice);

    if (outcome === "You win!") {
        scores.user++;
    } else if (outcome === "You lose!") {
        scores.computer++;
    }

    document.getElementById('user-choice').innerText = `Your Choice: ${userChoice}`;
    document.getElementById('computer-choice').innerText = `Computer Choice: ${computerChoice}`;
    document.getElementById('outcome').innerText = `Outcome: ${outcome}`;
    document.getElementById('user-score').innerText = scores.user;
    document.getElementById('computer-score').innerText = scores.computer;
}

// Reset function
function resetGame() {
    scores.user = 0;
    scores.computer = 0;
    document.getElementById('user-score').innerText = 0;
    document.getElementById('computer-score').innerText = 0;
    document.getElementById('outcome').innerText = "Game Reset!";
    document.getElementById('user-choice').innerText = "Your Choice: ";
    document.getElementById('computer-choice').innerText = "Computer Choice:";
}