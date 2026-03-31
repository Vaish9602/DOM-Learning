function Counter() {
    this.count = 0;
}

Counter.prototype.increment = function () {
    this.count++;
};

const c1 = new Counter();
const c2 = new Counter();

c1.increment();
c1.increment();

c2.increment();

console.log(c1.count); // 2
console.log(c2.count); // 1s