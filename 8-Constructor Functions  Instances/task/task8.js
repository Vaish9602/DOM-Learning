//Task 7: Todo Object
 function Todo(text){
    this.text=text;
    this.completed=false;
 }
 Todo.prototype.toggle=function(){
    this.completed=!this.completed;


 };
Todo.prototype.show=function(){
    console.log("task",this.text,"completed",this.completed)
}
const t1= new Todo("study")
t1.show();  
// Task: study | Completed: false

t1.toggle();

t1.show();  
// Task: study | Completed: true
