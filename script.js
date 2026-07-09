function getComputerChoice() {
    // Generate random number between 0 and 3
    let randomNumber = Math.floor(Math.random() * 3) +1; 
    // console.log(randomNumber)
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

// console.log(getComputerChoice());

function getHumanChoice() {
    let humanChoice = prompt("Rock, Paper, Scissors?");
    console.log(humanChoice);
    return humanChoice;
}

getHumanChoice();




