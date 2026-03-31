//Task 8: Check Memory Concept

function User(name){
    this.name= name;
    

    }
     User.prototype.greet= function(){
        
     }

const a= new User("A");
const b= new User("B")

console.log(a.greet === b.greet);
