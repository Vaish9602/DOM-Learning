const questions= document.querySelectorAll(".question");
questions.forEach((question)=>{
    question.addEventListener("click",()=>{
        const answer= question.nextSibling
          answer.classList.toggle("show");

    })
})