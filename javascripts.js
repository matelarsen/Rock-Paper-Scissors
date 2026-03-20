let humanChoice=null;
let computerChoice = null;
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let number = Math.floor(Math.random() *  3) ;
        switch (number){
            case 0:
                return "rock";
            break;
            case 1:
                return "paper";
            break;
            case 2:
                return "scissors";
            break;
            }
        }

function getHumanChoice(){
    let choice = window.prompt("Type your choice (rock, paper, scissors)", "");
    return choice.toLowerCase();
}

function playRound( humanChoice, computerChoice){
    if ( humanChoice == computerChoice ) {
        return -1;
    }
    switch (humanChoice){
        case "rock":
            if( computerChoice == "paper"){
                computerScore++;
                return 0;
            }
            else {
                humanScore++;
                return 1;
            }
        break;
        case "paper":
            if( computerChoice == "scissors"){
                computerScore++;
                return 0;
            }
            else {
                humanScore++;
                return 1;
            }
        break;
        case "scissors":
            if( computerChoice == "scissors"){
                computerScore++;
                return 0;
            }
            else {
                humanScore++;
                return 1;
            }
        break;
    }
    return;
}

function playGame(rounds){
    console.log("Welcome to the Rock-Paper-Scissors!");
    for(i=0;i<rounds;i++){
        const computerChoice = getComputerChoice();
        const humanChoice = getHumanChoice();
        playRound(humanChoice,computerChoice);
        console.log(`HumanChoice: ${humanChoice} 
ComputerChoice: ${computerChoice}`);
        console.log(`HumanScore: ${humanScore} 
ComputerScore: ${computerScore}`);
    }
}

let text = document.querySelector('#text');
let list = document.querySelector('#list');
let result = document.querySelector('#result');
let resultRound=0;

function checkWinner(){
    if((humanScore == 5)||(computerScore == 5)){
        text.textContent=null;
        if(humanScore>computerScore)
            result.textContent="You win the game!! Congrats";
        else
            result.textContent="You lose the game :(";
        return 1;
    }
    return 0;
}
function handleClick(event){
    let target = event.target;

    switch(target.id){
        case 'rock':
            humanChoice = "rock";
            text.textContent= "You selected "+ humanChoice;
            break;
        case 'paper':
            humanChoice= "paper";
            text.textContent= "You selected "+ humanChoice;
            break;
        case 'scissors':
            humanChoice="scissors";
            text.textContent= "You selected "+ humanChoice;
            break;
        case 'play':
            if(humanChoice==null){
                text.textContent="You cant play, you don't select your choice"
            }
            else{
                computerChoice = getComputerChoice();
                resultRound = playRound(humanChoice,computerChoice);
                switch(resultRound){
                    case 1:
                        text.textContent = "You win this Round!";
                        break;
                    case 0:
                        text.textContent = "You lose this Round :(";
                        break;
                    case -1:
                        text.textContent = "A draw!!";
                        break;
                }
                result.textContent = "The game is: \n You " + humanScore + " Computer " +computerScore;
            }
            if(checkWinner()){
                list.removeEventListener('click',handleClick);
            }
            humanChoice=null;
            break;
    }
}
list.addEventListener('click',handleClick)
