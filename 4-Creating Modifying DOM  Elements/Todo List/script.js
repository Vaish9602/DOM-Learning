const task= document.querySelector("#task");
const list= document.querySelector("#list");
const btn= document.querySelector("#addBtn")

btn.addEventListener("click",()=>{
   
    if(task.value="") return
        const li= document.createElement("li")
        li.textContent=text.value;

        const delBtn= document.createElement("button")
        delBtn.textContent="Delete"

        delBtn.addEventListener("click",()=>{
            li.remove()

        })
    li.appendChild(delBtn);

    list.appendChild(li);

    task.value = "";

    

})