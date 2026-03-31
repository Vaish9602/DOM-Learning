const addition= document.querySelector("#addition");
const subtraction=document.querySelector("#sub");
const multiply=document.querySelector("#multiply");
const division=document.querySelector("#division");
const ans=document.querySelector("#result");
const reset=document.querySelector("#reset")

let num1= 10;
let num2=20;
let result=0;
 addition.addEventListener("click",()=>{
    result=num1+num2
    ans.textContent=result
 });

 subtraction.addEventListener("click",()=>{
    result=num1-num2
    ans.textContent=result

 });

 multiply.addEventListener("click",()=>{
    result= num1*num2
    ans.textContent=result
 })

 division.addEventListener("click",()=>{
    result=num1/num2;
    ans.textContent=result
 })

 reset.addEventListener("click",()=>{
    result=0;
    ans.textContent=result
 })