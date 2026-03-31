const grand= document.getElementsByClassName("grandparent");
const parent=document.getElementsByClassName("parent");
const child=document.getElementById("child")
//The immediate parent of the <p> element.
console.log(child.parentElement)

 //The closest ancestor with class grandparent.
 console.log(child.closest(".grandparent"))