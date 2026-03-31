// Task 4: State Object
// Create object state with property count = 0
// Create function increment that increases count and logs it

let state={
    count:0
}
function increment(){
    state.count++;
    console.log(state.count)
}
function decrement(){
    state.count--;
    console.log(state.count)
}

function reset(){
    state.count=0;
    console.log(state.count)

}
increment(); // 1
increment(); // 2
decrement(); // 1
reset();