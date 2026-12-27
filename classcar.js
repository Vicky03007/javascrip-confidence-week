class Car {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;

    }
    details() {
        console.log(`${this.brand} is starting and the model is ${this.model} and then the years is ${this.year}`);
    }

}


let car1 = new Car("Toyota supra","Toyota", 1997);

car1.details();