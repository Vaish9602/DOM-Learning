const text= document.querySelector("#text");
const input= document.querySelector("#inputText")
const changeBtn= document.querySelector("#changeText");
const boldText= document.querySelector("#boldText");
const colorText= document.querySelector("#colorText")

changeBtn.addEventListener("click",()=>{
    text.textContent=input.value;

    
});
boldText.addEventListener("click",()=>{
    text.style.fontWeight= "bold";
})
colorText.addEventListener("click",()=>{
    text.style.color="pink";
})