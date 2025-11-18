
let getUserChoice = function (userInput) {
userInput = userInput.toLowerCase();

if(userInput === 'paper') {
 console.log('paper');
}else if(userInput === 'rock') {
    console.log('rock');
}else if(userInput === 'scissors') {
    console.log('scissors');
}else{
    console.log(error);
}
};
getUserChoice('scissors');

function getComputerChoice() {

  let computerChoice = Math.floor(Math.random() * 3); 

  if (computerChoice === 0) {
    console.log("rock");
  } else if (computerChoice === 1) {
    console.log("paper");
  } else if (computerChoice === 2) {
    console.log("scissors");
  } else {
    console.log("error");
  }
}
getComputerChoice();

function determineWinner (userChoice, computerChoice) {
   
if(userChoice === computerChoice) {
    console.log('tied');
   if(userChoice === 'rock') {
    console.log();
   }
} if(computerChoice === 'paper') {
    console.log('computer won');
}else{
    console.log('user won');
}
}

function playGame () {
    let userChoice = getUserChoice('rock');
    let computerChoice = getComputerChoice();
    console.log(userChoice);
    console.log(computerChoice);
    console.log(determineWinner(userChoice, computerChoice));
    }
playGame();
