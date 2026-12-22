const car = { brand: "Toyota",
    model: "i dont know",
    year: 1999
 };
car.brand = "Honda";
console.log(car.brand);   // ?

for(key in car){
    console.log(`${key}:${car[key]}`);

}