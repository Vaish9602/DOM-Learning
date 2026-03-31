const first= document.querySelector("#first")
const second= document.querySelector("#second")
const third= document.querySelector("#third")

// a) Get the previous sibling of the second paragraph.
console.log(second.previousElementSibling)
// b) Get the next sibling of the second paragraph.
console.log(second.nextElementSibling)
// c) Find all siblings of the second paragraph.

const siblings = Array.from(second.parentElement.children)
                      .filter(el => el !== second);

console.log(siblings);