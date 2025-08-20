let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const resetBtn = document.querySelector(".Reset-btn");

const reset = resetBtn.addEventListener("click", () =>{
    userScore = 0;
    compScore = 0;

    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
});

const getCompChoice = () =>{
    const options = ["Stone", "Paper" , "Scissors"];
    const randIndx = Math.floor(Math.random() * 3);
    return options[randIndx];
    // stone , paper , scissors
};

const drawGame = () => {
    msg.innerText = "Game was Draw. Play Game Again !! ";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin , userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win ! Your ${userChoice} beats ${compChoice} `;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lost ${compChoice} beats Your ${userChoice} `;;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) =>{
    console.log("user choice = " , userChoice);
    //Generate computer choice
    const compChoice = getCompChoice();

    if (userChoice === compChoice){
        // Draw Game;
        drawGame();
    }
    else{
        let userWin = true;
        if (userChoice === "Stone") {
          // comp choice may be paper , Scissor
          userWin = compChoice === "Paper" ? false : true;
        } else if (userChoice == "Paper") {
          // comp choice may be rock , scissors
          userWin = compChoice === "Scissors" ? false : true;
        }else{
            // comop choice may be stone , paper
            userWin = compChoice === "Stone"? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) =>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});