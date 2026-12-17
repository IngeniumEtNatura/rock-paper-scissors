// DOM References
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scisors")

const roundResult = document.querySelector("#roundResult");
const score = document.querySelector("#score");
const endPrompt = document.querySelector("#endPrompt");
const buttons = document.querySelectorAll("button");

// Game State
let humanScore = 0;
let computerScore = 0;

// Game Functions
function getComputerChoice() {
    const number = Math.floor(Math.random() * 9) + 1;
    
    if (number <= 3) {
        return "rock";
    } else if (number <= 6) {
        return "paper";
    } else if (number <= 9) {
        return "scissors"
    }
};

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        roundResult.textContent = "It's a tie! No one wins.";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        roundResult.textContent = "Congrats, you won this round!";
        humanScore++;
    } else if (
        (humanChoice === "rock" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock")
    ) {
        roundResult.textContent = "The computer wins this round.";
        computerScore++;
    }
    score.textContent = `Your Score: ${humanScore} | Computer Score: ${computerScore}`;
    checkWinner();
};

function checkWinner() {
    if (humanScore === 5) {
        endPrompt.textContent = "Congrats on winning the game!";
    } else if (computerScore === 5) {
        endPrompt.textContent = "Looks like the computer won. Better luck next time!";
    } if (humanScore === 5 || computerScore === 5) {
        buttons.forEach (button => {
            button.disabled = true;
        });
    }
};  

// Event Listeners
rock.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});
paper.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});
scissors.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
});