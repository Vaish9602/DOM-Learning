const form= document.querySelector("#form");
const list=document.querySelector("#list")

let users=[];
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const name= document.querySelector("#userName").value;
    const email=document.querySelector("#userEmail").value;
    const password= document.querySelector("#password").value;
    const user={
        name:name,
        email:email,
        password:password
    };

    users.push(user)
    displayUsers();
    form.reset();

    
})


function displayUsers(){
    list.innerHTML="";
    for(let i=0;i<users.length;i++){
        let li= document.createElement("li");
        li.textContent=users[i].name + " - " + users[i].email;
        list.appendChild(li)
    }
}