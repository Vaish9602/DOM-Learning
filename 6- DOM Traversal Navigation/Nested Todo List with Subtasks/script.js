const taskInput= document.querySelector("#taskInput")
const taskList= document.querySelector("#taskList")
const addBtn= document.querySelector("#addBtn")

//Add a new task and add subtasks under it.
addBtn.addEventListener("click",()=>{

    const newTask= taskInput.value.trim();
    if(newTask==="") return;
    const input= createTask(newTask)
    taskList.appendChild(input)
    taskInput.value="";

})
function createTask(text){
    let li= document.createElement("li")
    let span = document.createElement("span");
    span.textContent=text;
    li.appendChild(span)

    const deleteBtn=document.createElement("button")
    deleteBtn.textContent= "delete"
    deleteBtn.addEventListener("click",()=>{

        li.remove()
       
    })
      li.appendChild("delBtn")
         return li;

   
}