// Define global variables
let humanScore = 0;
let computerScore = 0;



// Functions
function getComputerChoice() {
  // Generate random number between 0 and 3
  let randomNumber = Math.floor(Math.random() * 3) + 1;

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







