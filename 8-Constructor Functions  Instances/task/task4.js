//LEVEL 3: Prototype (CORRECT WAY)
function User(name){
    this.name=name;
    User.prototype.greet= function(){
        console.log("hello",this.name)
    }
}
 const u1= new User("A")
 const u2 = new User("B")

 u1.greet();
 u2.greet();
 console.log(u1.greet===u2.greet);
 