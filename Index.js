const PlayBtn = document.getElementById("Playbtn");
const inputcontainer = document.getElementById("inputcontainer");
const input = document.getElementById("input");
const Submitbtn = document.getElementById("Submitbtn");
const Message = document.getElementById("Message");
let randomNumber;
PlayBtn.addEventListener("click",()=>{
    randomNumber = Math.floor(Math.random()*10)+1;
    console.log( "Random Number:",randomNumber);
    PlayBtn.hidden=true;
    inputcontainer.hidden=false;
});
Submitbtn.addEventListener("click",()=>{
    let guess = Number(input.value);
    Message.hidden = false;
    if(guess === randomNumber){
Message.textContent = "Awesome! Correct Guess";
    }
    else if(guess<randomNumber){
        Message.textContent = "Too Low ☹️.Retry!";
    }
    else{
        Message.textContent = "Too High ☹️.Retry!";
    }
});