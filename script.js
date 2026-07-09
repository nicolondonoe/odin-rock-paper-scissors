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
    console.log('Human choice is ' + humanChoice); 
    return humanChoice;
}

function playRound() {
    // switch user input to lowercase

    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    humanSelection = humanSelection.toLowerCase();


    if (humanSelection === computerSelection) {
        return 'tie';
    } else {
            // if user chooses rock
        if (humanSelection === 'rock' && computerSelection === 'scissors') {
            humanScore++;
            console.log('You win!');
            
        } else if (humanSelection === 'rock') {
            computerScore++;
            console.log('You lose!');
        }
        
        // if user chooses scissors
        if (humanSelection === 'scissors' && computerSelection === 'paper') {
            humanScore++;
            console.log('You win!');
            
        }
        else if (humanSelection === 'scissors') {
            computerScore++;
            console.log('You lose!');
        }

        // if user chooses paper
        if (humanSelection === 'paper' && computerSelection === 'rock') {
            humanScore++;
            console.log('You win!');
            
        }
        else if (humanSelection === 'paper') {
            computerScore++;
            console.log('You lose!');
        }
    }
}

function playGame() {
    // round result will be tie or undefined in case of win.
    let roundResult;
    let round;
    for (i = 0; i < 5; i++) {
        round = i+1;
        console.log('Round ' + round);

        roundResult = playRound();

        if (roundResult === 'tie') {
            i--; 
            console.log("It's a tie! Play again")
        } 
            
        console.log('Human score is: ' + humanScore);
        console.log('Computer score is: ' + computerScore);

    }
    
    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else {
        console.log("You lost the game...");
    }

}

playGame();






