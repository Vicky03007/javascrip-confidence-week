class Animal{
    constructor(name){
        this.name = name;
    }

    makeSound(){
        console.log("Animal makes sound");
    }
}

class Dog extends Animal{
    makeSound(){
        super.makeSound();
        console.log(`${this.name} barks`);
    }
}

let dog1 = new Dog("Tommy");
dog1.makeSound();