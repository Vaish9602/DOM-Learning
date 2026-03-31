const correct = document.querySelector("#correct");
const high = document.querySelector("#high");
const low = document.querySelector("#low");
const result = document.querySelector("#randomNumber");

let random = Math.floor(Math.random()*10)+1;

correct.addEventListener("click",()=>{
let num = Number(result.textContent);

if(num === random){
result.textContent="Correct Guess!";
}else{
result.textContent="Wrong Guess!";
}
});

high.addEventListener("click",()=>{
let num = Number(result.textContent);

if(num > random){
result.textContent="Too High";
}else{
result.textContent="Try Again";
}
});

low.addEventListener("click",()=>{
let num = Number(result.textContent);

if(num < random){
result.textContent="Too Low";
}else{
result.textContent="Try Again";
}
});