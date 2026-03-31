// Task 5: Configuration Object
// Create function createBox({width, height, color})
// It creates a <div> with given properties and adds to DOM
function createBox({width,height,color}){
    const div=document.createElement("div");
    div.style.height=innerHeight+"px";
    div.style.width=width+"px";
    div.style.backgroundColor=color;
    document.body.appendChild(div)
}
createBox({width:100,height:100,color:"red"});