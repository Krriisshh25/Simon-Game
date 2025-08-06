let gameSeq=[];
let userSeq=[];
let level =0;
let started = false;
let colors = ["red", "aqua", "orange", "blue"];

document.addEventListener ("keypress", function () {
    if (started == false){
        started = true;
        levelUp();
    }
}
);

function btnFlash(btn){
    btn.classList.add ("flash");
    setTimeout (function() {
        btn.classList.remove ("flash");
    }, 100);
}

function userFlash(btn){
    btn.classList.add ("userFlash");
    setTimeout (function() {
        btn.classList.remove ("userFlash");
    }, 100);
}

function levelUp() {
    userSeq=[]
    level++;
    let ins =  document.querySelector ("h3");
    ins.innerText = `Level ${level}`;

    let rand = Math.floor (Math.random() * 4);
    let randCol = colors [rand];
    let randBtn = document.querySelector (`.${randCol}`);
    gameSeq.push (randCol);
    console.log (gameSeq);
    btnFlash(randBtn);
}

function checkAns(idx){
    if (userSeq[idx]==gameSeq[idx]){
        if (userSeq.length == gameSeq.length){
            setTimeout (levelUp, 750);
        }
    }
    else{
        let ins =  document.querySelector ("h3");
        ins.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start.`
        reset();
    }
}

function btnPress (){
    let btn = this;
    userFlash (btn);

    userColor = btn.getAttribute ("id");
    userSeq.push (userColor);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll (".inner");
for (btn of allBtns){
    btn.addEventListener ("click", btnPress);
}

function reset(){
    gameSeq=[];
    userSeq=[];
    level =0;
    started = false;
}