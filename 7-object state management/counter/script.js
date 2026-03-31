const increment= document.querySelector("#increment")
const decrement = document.querySelector("#decrement")
const reset = document.querySelector("#reset")
const countEl=document.querySelector("#count")
 const state={
    count:0
 }
 function render(){
    countEl.textContent=state.count
    if(state.count>5){
      countEl.style.color="green"
    }else if(state.count===0){
      countEl.style.color="red"

    }else{
      countEl.style.color="black"
    }
   }
     increment.addEventListener("click",function(){
      state.count++;
      render()

     })
     decrement.addEventListener("click",function(){
      if(state.count>0){
         state.count--;
         render()

      }
      
     
     })
     reset.addEventListener("click",function(){
      state.count=0;
       render()
     })
     render()
    
 