//LEVEL 4: Counter Constructor
 function Counter(){
    this.count=0;
    Counter.prototype.increment=function(){
        this.count++;
    }
    Counter.prototype.decrement=function(){
        if(this.count>0){
            this.count--;

        }
    }
    Counter.prototype.reset= function(){
        this.count=0;

    }

 }
  const c1= new Counter()
  const c2= new Counter()
  c1.increment()
  c2.increment()
  console.log(c1.count)
  console.log(c2.count)