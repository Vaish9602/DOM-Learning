// Task 2: Object Method
// Add method info() to car that prints "Brand: Toyota, Model: Corolla"
// Call the method
let car={
    brand:"toyota",
    model:"corolla",
    year:2025,

    info:function(){
        console.log("Brand:",this.brand,"Model:",this.model)
    }

}
car.info()