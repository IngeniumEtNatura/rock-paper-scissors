function getComputerChoice(min, max) {
    const minCeiled = Math.ceil(1);
    const maxFloored = Math.floor(9);
    let number = Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
    
    if (number <= 3) {
        return "rock";
    } else if (number <= 6) {
        return "paper";
    } else if (number <= 9) {
        return "scissors"
    }
}
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scisors")

let humanScore = 0;
let computerScore = 0;
let tieScore = 0

function playRound(x, y) {
    if (x === y) {
        console.log("It's a tie! No one wins.");
        tieScore++;
    } else if (
        (x === "rock" && y === "scissors") ||
        (x === "paper" && y === "rock") ||
        (x === "scissors" && y === "paper")
    ) {
        console.log("Sorry, the computer wins this round.");
        computerScore++;
    } else if (
        (x === "rock" && y === "paper") ||
        (x === "paper" && y === "scissors") ||
        (x === "scissors" && y === "rock")
    ) {
        console.log("Congrats, you won this round!");
        humanScore++;
    }
}

function playGame(num) {
    const x = getComputerChoice();
    const y = getHumanChoice();
    console.log(num, x, y)
    playRound(x, y);
    if (num > 1) {
        playGame(num - 1);
    }
}


function gameScore(humanScore, computerScore, tieScore) {
    if (humanScore > computerScore) {
        console.log("Congrats on winning the game!")
    } else if (computerScore > humanScore) {
        console.log("Looks like the computer won this game. Better luck next time");
    } else {
        console.log("No winner this time. Play again?")
    }
console.log("Your score: " + humanScore);
console.log("The computer's score: " + computerScore);
console.log("Ties: " + tieScore);
}
gameScore(humanScore, computerScore, tieScore);