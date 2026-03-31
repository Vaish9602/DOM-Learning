const  text= document.querySelector("#text");
const input= document.querySelector("#inputText")
const btn= document.querySelector("#changeQuote");


btn.addEventListener("click",()=>{
    text.textContent= input.value
    input.value = "";

})