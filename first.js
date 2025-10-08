let userScore=0;
let computerScore=0;

let userScorePara=document.querySelector("#user-score");
let computerScorePara=document.querySelector("#computer-score");

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector(".msg");

const genCompChoice=() =>{
    let options=["rock","paper","scissor"];
    let randOption=Math.floor(Math.random()*3);
    return options[randOption];
}


const playGame=(userChoice) =>{
    const compChoice=genCompChoice();
    if(userChoice=="rock" && compChoice=="paper" || 
        userChoice=="paper" && compChoice=="scissor" ||
        userChoice=="scissor" && compChoice=="rock" ){
        computerScore++;
        computerScorePara.innerText=computerScore;
        msg.innerText=`computer won ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
    else if (userChoice=="paper" && compChoice=="rock" ||
        userChoice=="scissor" && compChoice=="paper" ||
        userChoice=="rock" && compChoice=="scissor"){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`you won! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    } else {
        msg.innerText="draw";
        msg.style.backgroundColor="yellow";
        
    }

}

choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{
        const userChoice=choice.getAttribute("id")
        playGame(userChoice);
       

    });
});



