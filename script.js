

let message = "Please Enter your choice (rock, paper, scissors)";
let humanChoice = "";

function getHumanChoice() {
	return  prompt(message).toLowerCase();

}

function getComputeChoice() {
	max = 3;
	let choices = ["rock", "paper", "scissors"];
	choice = Math.floor(Math.random() * max) % choices.length;
	return choices[choice];
}

getHumanChoice();
let computerChoice = getComputeChoice();
console.log("The computer choice is " + computerChoice);

switch (humanChoice) {
	case "rock":
		if (computerChoice === "rock")
			console.log("Draw");
		else if (computerChoice === "paper")
			console.log("Lost");
		else if (computerChoice === "scissors")
			console.log("Win");
		break;
	case "paper":
		if (computerChoice === "paper")
			console.log("Draw");
		else if (computerChoice === "scissors")
			console.log("Lost");
		else if (computerChoice === "rock")
			console.log("Win");
		break;
	case "scissors":
		if (computerChoice === "scissors")
			console.log("Draw");
		else if (computerChoice === "rock")
			console.log("Lost");
		else if (computerChoice === "paper")
			console.log("Win");
		break;
}