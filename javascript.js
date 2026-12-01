let answer = parseInt(prompt("Please enter Rock, Paper, or Scissors."))

function getComputerChoice(min, max) {
    const minCeiled = Math.ceil(1);
    const maxFloored = Math.floor(9);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}



