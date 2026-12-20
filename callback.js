function calculate(operation, a,b){
    return operation(a,b);
}

function add(a, b){
    return a + b;
}

function multiply(a,b){
    return a * b;
}

function sub(a,b){
    return a - b;
}
function divide(a,b){
    if(b === 0){
     
       return "Cannot divide by zero";
    }
    return a / b;
}
function modules(a, b){
    return a % b;
}
function repeat(n, action){
    for(let i =0; i<n; i++){
     action();
    }
}

console.log(calculate(sub, 7,2));
console.log(calculate(add, 5,5));
console.log(calculate(divide, 10,0));
console.log(calculate(multiply, 8,8));
console.log(calculate(divide, 10,2));
console.log(calculate(divide, 10,4));
console.log(calculate(modules,10, 3));

repeat(3, () => console.log("Hi"));
repeat(2, () => console.log("Vicky"));

