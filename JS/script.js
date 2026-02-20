const choices = ["Bear", "Ninja", "Hunter"];

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {

    let randomIndex = Math.floor(Math.random() * choices.length);
    let computerChoice = choices[randomIndex];

    let result = "";

    if (playerChoice === computerChoice) {
        result = "It's a tie!";
    }
    else if (
        (playerChoice === "Bear" && computerChoice === "Ninja") ||
        (playerChoice === "Ninja" && computerChoice === "Hunter") ||
        (playerChoice === "Hunter" && computerChoice === "Bear")
    ) {
        result = "You Win!";
        playerScore++;
    }
    else {
        result = "Computer Wins!";
        computerScore++;
    }

    document.getElementById("gameOutput").innerText =
        "You chose: " + playerChoice +
        "\nComputer chose: " + computerChoice +
        "\nResult: " + result;

    document.getElementById("scoreBoard").innerText =
"Player: " + playerScore + " | Computer: " + computerScore;

document.getElementById("scoreBoard").style.display = "block";
document.getElementById("playAgainBtn").style.display = "inline-block";

}
function playAgain() {
    document.getElementById("gameOutput").innerText = "Game results will appear here.";
    document.getElementById("playAgainBtn").style.display = "none";
}