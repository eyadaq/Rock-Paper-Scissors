
let choices = ["rock", "paper", "scissors"];
let message = "Please Enter your choice (rock, paper, scissors)"
let humanChoice = "";
function getHumanChoice() {
	humanChoice = prompt(message).toLowerCase();

}

function getComputeChoice() {
	max = 3;
	choice = Math.floor(Math.random() * max) % choices.length;
	return choices[choice];
}

getHumanChoice();
let computerChoice = getComputeChoice();
console.log("The computer choice is " + computerChoice);

switch (humanChoice) {
	case choices[0]:
		if (computerChoice === "rock")
			console.log("Draw");
		else if (computerChoice === "paper")
			console.log("Lost");
		else if (computerChoice === "scissors")
			console.log("Win");
		break;
	case choices[1]:
		if (computerChoice === "paper")
			console.log("Draw");
		else if (computerChoice === "scissors")
			console.log("Lost");
		else if (computerChoice === "rock")
			console.log("Win");
		break;
	case choices[2]:
		if (computerChoice === "scissors")
			console.log("Draw");
		else if (computerChoice === "rock")
			console.log("Lost");
		else if (computerChoice === "paper")
			console.log("Win");
		break;
}