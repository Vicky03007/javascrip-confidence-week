class Car {
    constructor(name, model, year) {
        this.name = name;
        this.model = model;
        this.year = year;

    }
    start() {
        console.log(`${this.name} is starting and the year is ${this.year}`);
    }

}


let car1 = new Car("Toyota supra", "Toyota", 1997);

car1.start();