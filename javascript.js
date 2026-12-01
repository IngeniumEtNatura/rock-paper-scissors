function getComputerChoice(min, max) {
    const minCeiled = Math.ceil(1);
    const maxFloored = Math.floor(9);
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}
let x = getComputerChoice ();
let result;

if (x <= 3) {
    result = "Rock";
} else if (x <= 6) {
    result = "Paper";
}else if (x <= 9) {
    result = "Scissors"
}
console.log(x, result);


