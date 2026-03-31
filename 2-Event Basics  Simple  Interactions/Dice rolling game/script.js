const diceStart= document.querySelector("#diceStart")
const diceStop=document.querySelector("#diceStop")
const dice= document.querySelector("#dice")


let result=0;
diceStart.addEventListener("click",()=>{
    result=Math.floor(Math.random()*6)+1;
    dice.textContent=result
});

diceStop.addEventListener("click",()=>{
    result=0;
    dice.textContent=result
});
