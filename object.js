const person = {
    name :"Vicky",
    city : "salem",
    greet:  () => `Hello ${person.name}`,
    sayAge(years){
        return `${years} years old`;
    }
};

person.job ="Developer";
delete person.city;

console.log(person.greet());
console.log(person.city);
console.log(person.sayAge(23));
console.log(person.job);