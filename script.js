let humanScore = 0;
let computerScore = 0;
let isGameOver = false;


const roundResultDisplay = document.querySelector("#round-result");
const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const finalWinnerDisplay = document.querySelector("#final-match-winner");


function getComputerChoice() {
    const randomNumber = Math.random();
    if (randomNumber < 0.34) return "rock";
    if (randomNumber < 0.67) return "paper";
    return "scissors";
}


function playRound(humanChoice) {
    
    if (isGameOver) return;

    const computerChoice = getComputerChoice();

    
    if (humanChoice === computerChoice) {
        roundResultDisplay.textContent = `🤝 It's a tie! Both chose ${humanChoice}.`;
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        roundResultDisplay.textContent = `🎉 You win this round! ${humanChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        roundResultDisplay.textContent = `🤖 You lose this round! ${computerChoice} beats ${humanChoice}.`;
    }

    
    playerScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;

    
    checkMatchWinner();
}


function checkMatchWinner() {
    if (humanScore === 5) {
        finalWinnerDisplay.textContent = "🏆 Congratulations! You defeated the machine!";
        isGameOver = true;
    } else if (computerScore === 5) {
        finalWinnerDisplay.textContent = "💻 Game Over! The computer conquered the match.";
        isGameOver = true;
    }
}


document.querySelector("#rock").addEventListener("click", () => playRound("rock"));
document.querySelector("#paper").addEventListener("click", () => playRound("paper"));
document.querySelector("#scissors").addEventListener("click", () => playRound("scissors"));