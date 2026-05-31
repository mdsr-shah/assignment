// Task 5 — Constructor Pattern

function Car(brand) {

    this.brand = brand;

    this.start = function () {
        console.log(`${this.brand} started`);
    };

    this.stop = function () {
        console.log(`${this.brand} stopped`);
    };
}

const car1 = new Car("Toyota");
const car2 = new Car("Honda");

car1.start();
car2.stop();