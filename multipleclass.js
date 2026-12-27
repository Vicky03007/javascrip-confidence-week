class Car {
    constructor(Brand, Model, Year) {
        this.Brand = Brand;
        this.Model = Model;
        this.Year = Year;

    }
    details() {
        console.log(`Brand: ${this.Brand}`);
        console.log(`Model: ${this.Model}`);
        console.log(`Year: ${this.Year}`);

    }
}

let car1 = new Car("BMW", "M5", 1998);
let car2 = new Car("Rolls Royce", "dont know", 1999);
let car3 = new Car("Mercedes", "gwagan", 1978);
let car4 = new Car("Ferrari", "Porche", 1988);

car1.details();
car2.details();
car3.details();
car4.details();