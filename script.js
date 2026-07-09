// Define global variables
let humanScore = 0;
let computerScore = 0;

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

// Functions
function getComputerChoice() {
    // Generate random number between 0 and 3
    let randomNumber = Math.floor(Math.random() * 3) +1; 

    // Assign rock, paper or scissor
    let computerChoice;
    if (randomNumber === 0) {
        computerChoice = "rock";
    }
    else if (randomNumber === 1) {
        computerChoice = "paper";
    }
    else {
        computerChoice = "scissors"
    }
    
   console.log('Computer choice is ' + computerChoice); 
   return computerChoice; 
}

function getHumanChoice() {
    let humanChoice = prompt("Rock, Paper, Scissors?");
    return humanChoice;
}

function playRound(humanSelection, computerSelection) {
    // switch user input to lowercase
    humanSelection = humanSelection.toLowerCase();

    // if user chooses rock
    if (humanSelection === 'rock') {
        humanScore++;
        console.log('You win!');
        console.log('Human score is: ' + humanScore);
    }
    else {
        computerScore++;
        console.log('You lose!');
    }
    
    // if user chooses scissors
    if (humanSelection === 'scissors') {
        humanScore++;
        console.log('You win!');
        console.log('Human score is: ' + humanScore);
    }
    else {
        computerScore++;
        console.log('You lose!');
    }

    // if user chooses paper
    if (humanSelection === 'paper') {
        humanScore++;
        console.log('You win!');
        console.log('Human score is: ' + humanScore);
    }
    else {
        computerScore++;
        console.log('You lose!');
    }
}

playRound(humanSelection, computerSelection);






