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

function testRandomization(iterations) {
    let rockCount = 0;
    let paperCount = 0;
    let scissorsCount = 0;

    for (let i= 0; i < iterations; i++) {
       const choice = getComputerChoice();

       if (choice === "rock") {
        rockCount++;
       } else if (choice === "paper") {
        paperCount++;
       } else if (choice === "scissors") {
        scissorsCount++;
       }
    }
    console.log(`Rock: ${(rockCount / iterations) * 100}%`);
    console.log(`Paper: ${(paperCount / iterations) * 100}%`);
    console.log(`Scissors: ${(scissorsCount / iterations) * 100}%`);
}
testRandomization(100000);