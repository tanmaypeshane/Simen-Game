let gameseq=[];
let userseq=[];
let highscore=[];
let btn=["yellow","red","purple","green"]
let started= false;
let level= 0;

let h2 = document.querySelector("h2");
let body=document.querySelector("body")

document.addEventListener("keypress",function(){
    
    if(started == false){
      started = true;
    }
    levelup();
});

function levelup(){
    level++;
    userseq=[];
    h2.innerText=`Level ${level}`;

    let randIdx = Math.floor(Math.random()*3);
    let randColor=btn[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    gameseq.push(randColor);
    console.log(gameseq);
    gameFlash(randBtn);
}

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
    btn.classList.remove("flash")
    },250);
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
    btn.classList.remove("userFlash")
    },200);
}

function checkAns(idx){

    if(userseq[idx]==gameseq[idx]){
     if(userseq.length == gameseq.length){
        setTimeout(levelup,1000);
     }

    }
    else{
        highscore.push(level);
           console.log(highscore);
           let hscore=Math.max(...highscore);
        
        h2.innerHTML=`Game Over! Your Score was <b>${level}<b><br>
        High score is ${hscore}<br> `;
        
        let any=document.createElement("h3");
        document.querySelector("any");

        let press=document.querySelector('.press');
        press.append(any);

        any.innerText="Press any key to start";
        console.log(press);

        let white=setInterval(()=>{
        any.style.color="white";
        },300)

        let black=setInterval(()=>{
            any.style.color="black";
        },600)

    

        document.querySelector("body").style.background="red";
        setTimeout(function (){
            document.querySelector("body").style.background="white";
        },250);

        reset();
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);

    userColor=btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btns of allbtns){
  btns.addEventListener("click",btnPress)
}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
    
}