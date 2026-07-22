// Define global variables
let humanScore = 0;
let computerScore = 0;
const buttons = document.querySelectorAll("button");
const header = document.querySelector("h2");






// Functions
function getComputerChoice() {
  // Generate random number between 0 and 3
  let randomNumber = Math.floor(Math.random() * 3);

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
    header.textContent = "It's a tie!"
    return 'tie';
  } else {
    // if user chooses rock
    if (humanSelection === 'rock' && computerSelection === 'scissors') {
      humanScore++;
      header.textContent = "Rock beats scissors. You win!"

    } else if (humanSelection === 'rock') {
      computerScore++;
      header.textContent = "Computer choice is " + computerSelection + ". You lose..."
    }

    // if user chooses scissors
    if (humanSelection === 'scissors' && computerSelection === 'paper') {
      humanScore++;
      header.textContent = "Scissors beats paper. You win!"
      
    }
    else if (humanSelection === 'scissors') {
      computerScore++;
      header.textContent = "Computer choice is " + computerSelection + ". You lose..."
    }

    // if user chooses paper
    if (humanSelection === 'paper' && computerSelection === 'rock') {
      humanScore++;
      console.log('Paper beats rock, you win!');

    }
    else if (humanSelection === 'paper') {
      computerScore++;
      header.textContent = "Computer choice is " + computerSelection + ". You lose..."
    }
  }
}



buttons.forEach((button) => {

  button.addEventListener("click", (e) => playRound(e));

})







