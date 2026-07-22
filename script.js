// Define global variables
let humanScore = 0;
let computerScore = 0;
const buttons = document.querySelectorAll("button");
const header = document.querySelector("h2");
const humanScoreText = document.querySelector("#humanScore");
const computerScoreText = document.querySelector("#computerScore");
const roundText = document.querySelector("div.round");
let round = 0;
let winner;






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
      humanScoreText.textContent = "Human Score: " + humanScore;
      header.textContent = "Rock beats scissors. You win this round!";

    } else if (humanSelection === 'rock') {
      computerScore++;
      computerScoreText.textContent = "Computer Score: " + computerScore;
      header.textContent = "Computer choice is " + computerSelection + ". You lose...";
    }

    // if user chooses scissors
    if (humanSelection === 'scissors' && computerSelection === 'paper') {
      humanScore++;
      humanScoreText.textContent = "Human Score: " + humanScore;
      header.textContent = "Scissors beats paper. You win this round!";
      
    }
    else if (humanSelection === 'scissors') {
      computerScore++;
      computerScoreText.textContent = "Computer Score: " + computerScore;
      header.textContent = "Computer choice is " + computerSelection + ". You lose..."
    }

    // if user chooses paper
    if (humanSelection === 'paper' && computerSelection === 'rock') {
      humanScore++;
      humanScoreText.textContent = "Human Score: " + humanScore;
      header.textContent = "Paper beats rock. You win this round!";
    }
    else if (humanSelection === 'paper') {
      computerScore++;
      computerScoreText.textContent = "Computer Score: " + computerScore;
      header.textContent = "Computer choice is " + computerSelection + ". You lose...";
    }
  }


  round = humanScore+computerScore;
  roundText.textContent = "Round: " + round;
  
  if (round === 5) {
   winner = getWinner(humanScore, computerScore);
   console.log(winner);
   displayWinner(winner);
   resetScores();
  }

  
  
}

function getWinner(humanScore, computerScore) {
  if (humanScore > computerScore) {
    return "human";
  }
  else {
    return "computer";
  }
}

function displayWinner(winner) {
  if (winner === "human") {
    header.textContent = "You win! " + humanScore + "-" + computerScore;
  }
  else {
    header.textContent = "You lose! " + humanScore + "-" + computerScore;
  }
}

function resetScores() {
  humanScore = 0;
  computerScore = 0;
  round = 0;
  roundText.textContent = "Round: 0";
  humanScoreText.textContent = "Human Score: 0";
  computerScoreText.textContent = "Computer Score: 0";
}

buttons.forEach((button) => {

  button.addEventListener("click", (e) => playRound(e));

})







