let gameSeq= [];
let userSeq= [];
let started = false;
let level = 0;

let btns = ["yellow","red","purple","green"];
let h2 = document.querySelector("h2");
// step -1 : keyPress => game started
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started =true;
        levelUp();
    }
});
// step-2 : Flash+ level 1
function gameFlash(btn){
  btn.classList.add("flash");
  setTimeout(function(){
    btn.classList.remove("flash");
  },250);
}

function userFlash(btn){
  btn.classList.add("userflash");
  setTimeout(function(){
    btn.classList.remove("userflash");
  },250);
}

function levelUp(){
userSeq=[];
level++;
h2.innerText = `level ${level}`;

//  random btn
let randIdx = Math.floor(Math.random()*3);
let randColor = btns[randIdx];
let randbtn = document.querySelector(`.${randColor}`);
gameSeq.push(randColor);
console.log(gameSeq);
gameFlash(randbtn);

}
function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML=`Game Over! Your Score was <b>${level}</b><br> Press Any key to Start.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150)
        reset(); 
    }
};
// step 3: btn press
function btnpress(){
    let btn = this;
    userFlash(btn); 
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll(".btn")
    for(let btn of allBtns){
       btn.addEventListener("click",btnpress);
    }

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}