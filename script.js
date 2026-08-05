
// Pseudocode
let humanScore = 0;
let computerScore = 0;

// 1. create a function called getComputerChoice
function getComputerChoice(){
    // 2. return randomly either rock, paper, or scissors
    const resultArray = ["rock", "paper", "scissors"];
    const index = Math.floor(Math.random() * resultArray.length);
    return resultArray[index];
}

// 1. create a function called getHumanChoice
function getHumanChoice() {
    const buttons = document.querySelectorAll("button");
    buttons.forEach(button => button.addEventListener("click", () => {
        playRound(button.id, getComputerChoice());
    }));
}


 const result = document.getElementById('result');
 const getPlayerScore = document.getElementById('human-score');
 const getComChoice = document.getElementById('computer-score');

 // get the span id elements
 const computer_score = document.getElementById('computer-score');
 const human_score = document.getElementById('human-score');

 function playRound(humanChoice, computerChoice) {

    // if (computerScore < 5 && humanScore < 5)
        if (humanChoice === computerChoice) {
            result.textContent = "Tie";
        } else if (computerChoice === "rock" && humanChoice === "scissors") {
            computerScore++;
            computer_score.textContent = `${computerScore}`;
            result.textContent = "You lose! Rock beats Scissors";
        } else if (computerChoice === "paper" && humanChoice === "rock") {
            computerScore++;
            computer_score.textContent = `${computerScore}`;
            result.textContent = "You lose! Paper beats Rock";
        } else if (computerChoice === "scissors" && humanChoice === "paper") {
            computerScore++;
            computer_score.textContent = `${computerScore}`;
            result.textContent = "You lose! Scissors beats Paper";
        } else {
            humanScore++;
            human_score.textContent = `${humanScore}`;
        }
}


function playGame() {
    
    // for (let i = 0; i < 5; i++) {
    //     const computerSelection = getComputerChoice();
    //     const humanSelection = getHumanChoice();
    //     playRound(humanSelection, computerSelection);
    // }
            // const rock = document.querySelector("#rock");
            // const paper = document.querySelector("#paper");
            // const scissors = document.querySelector("#scissors");
            
            // rock.addEventListener("click", () => playRound("rock", getComputerChoice()));
            // paper.addEventListener("click", () => playRound("paper", getComputerChoice()));
            // scissors.addEventListener("click", () => playRound("scissors", getComputerChoice()));
            getHumanChoice();
        
        
        if (humanScore > computerScore) {
            getComChoice.textContent = `${computerScore}`;
            getPlayerScore.textContent = `${humanScore}`

            result.textContent = `You win! ${humanScore} to ${computerScore}`;
        } else if (humanScore < computerScore) {
            const result = document.createElement("p");
            result.textContent = `You lose! ${humanScore} to ${computerScore}`;
            document.body.appendChild(result);
        } else {
            const result = document.createElement("p");
            result.textContent = `Tie ${humanScore} to ${computerScore}`
        }

}

playGame();
//2.  
// playGround(humanSelection, computerSelection);