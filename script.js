// Define global variables
let humanScore = 0;
let computerScore = 0;

// Functions
function getComputerChoice() {
    // Generate random number between 0 and 3
    let randomNumber = Math.floor(Math.random() * 3) +1; 

    // Assign rock, paper or scissor
    let computerChoice;
    if (randomNumber === 0) {
        computerChoice = "Rock";
    }
    else if (randomNumber === 1) {
        computerChoice = "Paper";
    }
    else {
        computerChoice = "Scissors"
    }
    
   return computerChoice; 
}

function getHumanChoice() {
    let humanChoice = prompt("Rock, Paper, Scissors?");
    return humanChoice;
}






