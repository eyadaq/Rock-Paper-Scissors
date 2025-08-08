let counter = 0;
let roundsWon = 0;
let roundsLost = 0;

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function determineWinner(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "Draw";
    }
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        roundsWon++;
        return "Win";
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        roundsWon++;
        return "Win";
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        roundsWon++;
        return "Win";
    } else {
        roundsLost++;
        return "Lost";
    }
}

function displayResult(computerChoice, result) {

	let displayComputerChoice = document.querySelector(".computerChoise");
    let finalResult = document.querySelector(".result");
    let resultCounter = document.querySelector(".counter");
	displayComputerChoice.textContent = `Computer Choosen : ${computerChoice}`;
    finalResult.textContent = `Round Result ${result}`
    resultCounter.textContent = `Round : ${counter}`
}

function updateCounter()
{
	counter++;
}

function checkCounter()
{
	if (counter >= 5)
	{  
        let playing = document.querySelectorAll(".playing");
        let finalResult = document.querySelector(".finished");
    
        playing.forEach(element => {
            element.classList.toggle("hiddin");
        });
        
        if (roundsWon > roundsLost)
        {
            finalResult.textContent = "You Won";
        }
        else if (roundsLost > roundsWon) {
            finalResult.textContent = "You Lost";
        }
        else {
            finalResult.textContent = "It's a Draw";
        }
        finalResult.classList.toggle("hiddin");
	}
}

function playGame(humanChoice) {
	
    const computerChoice = getComputerChoice();
    const result = determineWinner(humanChoice.toLowerCase(), computerChoice);
    updateCounter();
    displayResult(computerChoice, result);
	checkCounter();
}

function 	resetGame()
{
    location.reload(); 
}