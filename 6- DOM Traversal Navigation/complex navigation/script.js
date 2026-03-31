const menu= document.querySelector(".menu")
const item=document.querySelector(".item")
const submenu=document.querySelector(".submenu")




// a) Get the parent .item of the first submenu <p>.

const  firstP= submenu.firstElementChild
console.log(firstP.closest(".item"))
// b) Get all sibling <p> elements of the first submenu <p>.


const sibling=Array.from(firstP.parentElement.children).filter(el=>el!==firstP)
console.log(siblings);

// c) Change the text color of all submenu items to blue.
Array.from(submenu.children).forEach(p=>{
    p.style="blue"
})