const rockBtnEl = document.querySelector(".main__rock");
const paperBtnEl = document.querySelector(".main__paper");
const scissorsBtnEl = document.querySelector(".main__scissors");

const resultEl = document.querySelector(".main__result");
const scoreEl = document.querySelector(".main__score");

function getComputerChoice() {
  let n = Math.floor(Math.random() * 3) + 1;
  if (n === 1) {
    return "rock";
  } else if (n === 2) {
    return "paper";
  } else {
    return "scissors";
  }
}

//console.log(getComputerChoice());

let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice) {
  humanChoice = humanChoice.toLowerCase();
  const computerChoice = getComputerChoice();

  if (humanChoice === computerChoice) {
    resultEl.textContent = "It's a tie";
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    resultEl.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
    humanScore++;
  } else {
    resultEl.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
    computerScore++;
  }
  if(humanScore === 5) {
    resultEl.textContent = "You Win!"
    humanScore = 0;
    computerScore = 0
  }
  if(computerScore === 5) {
    resultEl.textContent = "You Lost!"
    humanScore = 0;
    computerScore = 0
  }
  scoreEl.textContent = `You: ${humanScore}   Pc: ${computerScore}`
}

rockBtnEl.addEventListener("click", () => playRound("rock"));

paperBtnEl.addEventListener("click", () => playRound("paper"));

scissorsBtnEl.addEventListener("click", () => playRound("scissors"));
