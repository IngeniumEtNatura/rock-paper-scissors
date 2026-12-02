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
const x = getComputerChoice();

console.log(x, result);

function getHumanChoice() {
    return prompt("Please enter Rock, Paper, or Scissors.").toLowerCase();
}

const y = getHumanChoice();
console.log(y)

let humanScore = 0;
let computerScore = 0;
let tieScore = 0

function playRound(x, y) {
    if (x === y) {
        console.log("It's a tie! No one wins.");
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
playRound(x, y)

function playGame(playRound())