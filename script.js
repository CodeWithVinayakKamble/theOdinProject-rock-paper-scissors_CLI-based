
const getHumanChoice = () => {
    const userInput = prompt("Enter Your Input From : rock | paper | scissors").trim().toLowerCase();
    return userInput;
}

const getComputerChoice = () => {
    const choice = Math.floor(Math.random() * 3 + 1);
    if (choice === 1) return "rock"
    if (choice === 2) return "paper"
    if (choice === 3) return "scissors"
}

const playGame = () => {
    let humanScore = 0;
    let computerScore = 0;
    let tieScore = 0;

    const playRound = (humanChoice, computerChoice) => {
        if (humanChoice === computerChoice) {
            tieScore += 1;
        } else if ((humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")) {
            humanScore += 1;
        } else {
            computerScore += 1;
        }
    }

    for (let i = 1; i <= 5; i++) {
        playRound(getHumanChoice(), getComputerChoice())

    }

    if (humanScore > computerScore) {
        alert(`Human Won , Final Score after 5 Sets Of Round , HumanScore : ${humanScore} | computerScore : ${computerScore}`)

    } else if (humanScore === computerScore) {
        alert(`No one Won !! Both has Equal Score , HumanScore : ${humanScore} | ComputerScore : ${computerScore} | Tie Rounds : ${tieScore}`)
    }
    
    else {
        alert(`Computer Won , Final Score after 5 Sets Of Round , computerScore : ${computerScore} | HumanScore : ${humanScore} `)
    }
};

playGame();

