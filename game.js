let userScore=0;
let compScore=0;
 
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const user_score=document.querySelector("#user-score");
const comp_score=document.querySelector("#comp-score");

const genCompChoice =() =>{
    //rock paper scissor
    const option=["rock","paper","scissor"];
     const randIdx=Math.floor(Math.random()*3); //multiply by thrree to get in range between 0 to 2
    return option[randIdx];

};
const DrawGame =()=>{
 console.log("game was draw");
  msg.innerText="Game was Draw 😪";
  msg.style.backgroundColor="rgb(84, 6, 41) ";
};
const showWinner=(userWin ,compChoice,userChoice)=>{
     if(userWin){
        userScore++;
        user_score.innerText=userScore;
        console.log("You win");
        msg.innerText=`You win. 😎 Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
     }
     else{
        compScore++;
        comp_score.innerText=compScore;
        console.log("you lose");
         msg.innerText=`You Lose. 😢 Computer ${compChoice} beats ${userChoice}`;
         msg.style.backgroundColor="Red";
     }
};
const playGame=(userChoice)=>{
     console.log("User choice = ",userChoice);
     //generate computer choice
     const compChoice=genCompChoice();
     console.log("Computer choice = ",compChoice);
     if(userChoice==compChoice){
        //Draw game
        DrawGame();

     }
     else{
        let userWin=true;
        if(userChoice=="rock"){
            //scissor paper
           userWin= compChoice=="paper"? false:true;
        
        }else if(userChoice=="paper"){
            //rock scissor
            userWin= compChoice=="scissor"? false:true;
        }
        else{
            //rock paper
             userWin= compChoice=="rock"? false:true;
        }
        showWinner(userWin ,compChoice,userChoice);
     }
};
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
      console.log("choice was clicked",userChoice);
      playGame(userChoice);
    })
})