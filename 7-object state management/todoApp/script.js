const taskInput= document.querySelector("#inputTask")
const btn= document.querySelector("#addTask")
const list = document.querySelector("#list")
  
btn.addEventListener("click",()=>{
    let newTask= taskInput.value.trim()
    if(newTask!==""){
         let inputText= createTask(newTask)
         list.appendChild(inputText)
         taskInput.value= "";

    }

   
})

//add task
 function createTask(text){
    let li= document.createElement("li")
    let span=document.createElement("span")
    span.textContent=text
     li.appendChild(span)
       // complete toggle on click
    span.addEventListener("click", () => {
        span.classList.toggle("complete");
    });

    li.appendChild(span);


    // delbutton
    const deleteBtn= document.createElement("button")
    deleteBtn.textContent="delete"
    deleteBtn.addEventListener("click",()=>{
        li.remove()
    })
     li.appendChild(deleteBtn);

    return li; 
  
 }