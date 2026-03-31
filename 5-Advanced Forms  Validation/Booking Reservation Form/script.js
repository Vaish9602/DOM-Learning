const form = document.querySelector("#form")
const name=document.querySelector("#name")
const email= document.querySelector("#email")
const date= document.querySelector("#date")
const time=document.querySelector("#time")
const number=document.querySelector("#number")
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const dateError = document.querySelector("#dateError");
const timeError = document.querySelector("#timeError");
const peopleError = document.querySelector("#peopleError");

const successMsg = document.querySelector("#successMsg");
 

form.addEventListener("input",(event)=>{
    event.preventDefault();
    let isValid= true;
    if(!name.value.trim().length<3){
        nameError.textContent="Name must be at least 3 characters"
        isValid=false;
    }else{
        nameError.textContent= "";

    }
    if(!email.value.trim().includes("@")){
        emailError.textContent=" enter valid email"
        isValid=false;

    }else{
        emailError.textContent="";
    }
    
     const today = new Date().toISOString().split("T")[0];
    if(date.value === "" || date.value < today){
        dateError.textContent = "Select valid future date";
        isValid = false;
    } else {
        dateError.textContent = "";
    }
     if(time.value === ""){
        timeError.textContent = "Select time";
        isValid = false;
    } else {
        timeError.textContent = "";
    }


    if(people.value < 1 || people.value > 10){
        peopleError.textContent = "Enter 1 to 10 people";
        isValid = false;
    } else {
        peopleError.textContent = "";
    }


    if(isValid){
        successMsg.textContent = "Booking successful!";
        form.reset();
    }
})