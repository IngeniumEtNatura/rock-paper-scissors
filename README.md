# rock-paper-scissors
First project using javascript to create the game Rock Paper Scissors.

Pseudocode:
Get random input choice from the computer (rock, paper, or scissors)
    Input is taken from randomly generated number from Math.random (0-33 = rock; 34-66 = paper, 67-100 = scissors)
        FIGURE OUT how to set number ranges to specific variables
Get human choice from input
    ASSUME human will always enter a valid choice (case insensitive)
Keep track of game score
    Both sides start at 0
    Winning one round increases score by 1
    A tie does not increase the score for either side
    The console should return a string value to the human, "You win!"
A single round will compare the human choice to the computer choice
The game will consist of 5 rounds.
    The game will prompt the the user for inputs 5 times
    Game will loop 5 times
    After 5 rounds, reference the score and declare the human player the winner, the loser, or no winner (tie).