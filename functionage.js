function checkage(age){
    if(!Number.isInteger(age) || age < 0){
        console.log("Invalid number");
    }
    else if(age >= 18){
        console.log("You are an adult");
    }
    else{
        console.log("You are a child");
    }
}

checkage(33);

