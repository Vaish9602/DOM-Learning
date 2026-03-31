//Task 6: Student Result
function Student(name,marks){
    this.name=name;
    this.marks=marks;
}
    Student.prototype.getResult=function(){
        if(this.marks>=40){
          return "pass"
        }else{
            return "fail"
        }
    }

 const s1= new Student("Rutu",78)
 const s2 =new Student("Vaishnavi",23)

console.log(s1.getResult())
 console.log(s2.getResult())