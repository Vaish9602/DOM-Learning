const form= document.querySelector("#form")
const name=document.querySelector("#name")
const email=document.querySelector("#email")
const password=document.querySelector("#password")
const nameError= document.querySelector("#nameError")
const emailError=document.querySelector("#emailError")
const passwordError=document.querySelector("#passwordError")
const successMsg=document.querySelector("#successMsg")

const nameRegex=/^[A-Za-z]+$/
const emailRegex=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/
const passwordRegex=/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/

/*Name
Required (cannot be empty)
Minimum 3 characters
Only letters allowed */
function validateName(){
    let nameValue=name.value.trim();
    if(nameValue ===""){
        nameError.textContent="name cannot be empty"
        return false;

    }else if(!nameRegex.test(nameValue)){
        nameError.textContent="only letter allowed"
        return false
    }else if(nameValue.length<3){
        nameError.textContent="minimum 3 characters required"
        return false
    }else{
        nameError.textContent="";
         return true;

    }
   
}


/* Email
Required
Must contain @ and .
Valid email format (e.g., abc@gmail.com)*/
function emailValidation(){
    let emailValue=email.value.trim()
    if(emailValue===""){
        emailError.textContent="email is required";
        return false;
    }else if(!emailRegex.test(emailValue)){
        emailError.textContent="Invalid email"
        return false;
    }else{
        emailError.textContent="";
        return true;
    }


}

/*Password
Required
Minimum 6 characters
Must include:
1 uppercase letter
1 lowercase letter
1 number */

function passwordValidation(){
    let passwordValue=password.value;
    if(passwordValue===""){
        passwordError.textContent="password is required"
        return false;
    }else if(passwordValue.length<6){
        passwordError.textContent="minimum length six"
        return false
    }else if(!passwordRegex.test(passwordValue)){
        passwordError.textContent="invalid password"
        return false;
    }else{
        passwordError.textContent="";
        return true

    }
}
name.addEventListener("input",validateName);
email.addEventListener("input",emailValidation);
password.addEventListener("input",passwordValidation);

form.addEventListener("submit",(event)=>{
    event.preventDefault()
    let isValidName= validateName();
    let isValidEmail=emailValidation();
    let isValidPassword=passwordValidation();
    if(isValidName && isValidEmail && isValidPassword){
        successMsg.textContent="registration successfully"

    }else{
        successMsg.textContent=""
    }

    
})
