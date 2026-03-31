const ul= document.getElementById("fruits")

//  Log all child elements of the ul.
console.log(ul.children);
// b) Log all child nodes (including text nodes).
console.log(ul.childNodes)
// c) Access the first and last child elements.
console.log(ul.firstElementChild)
console.log(ul.lastElementChild)
// d) Access the second child element specifically.
console.log(ul.children[1])