const form=document.querySelector("#form")
const input=document.querySelector("#password")
const passwordError=document.querySelector("#passwordError")
const successMsg= document.querySelector("#successMsg")

const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/

function validatePassword(){
    let passwordValue= input.value
    if(passwordValue===""){
        passwordError.textContent="password is required"
        return false;
    }else  if(!passwordRegex.test(passwordValue)){
        passwordError.textContent="invalid password"
        return false;
    }else if(passwordValue.length<6){
        passwordError.textContent="password contain maximum 6 characters"
    }else{
        passwordError.textContent="";
        return true;

    }
}

input.addEventListener("input",validatePassword);

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    let isValidPassword=validatePassword();
    if(isValidPassword){
        successMsg.textContent="password is Strong";
    }

})