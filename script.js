// Define global variables
let humanScore = 0;
let computerScore = 0;
const buttons = document.querySelectorAll("button");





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

function getHumanChoice(e) {
  return e.target.textContent.toLowerCase();
}

function playRound(e) {
  // switch user input to lowercase

  let computerSelection = getComputerChoice();
  let humanSelection = getHumanChoice(e);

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



buttons.forEach((button) => {

  button.addEventListener("click", (e) => playRound(e));

})







