const text= document.querySelector("#text");
const namePerson= document.querySelector("#namePerson")
const rolePerson= document.querySelector("#rolePerson")
const name= document.querySelector("#name");
const role=document.querySelector("#role")

 const btn=document.querySelector("#change")

 btn.addEventListener("click",()=>{
   const newName= name.value
   const newRole= role.value
    namePerson.textContent= "name :"+ newName
    rolePerson.textContent=  "Bio:"+ newRole


 })

