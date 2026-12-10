function oddEven(n){
    if(!Number.isInteger(n)){
        console.log("Invalid input,Please enter valid integer");
    }
    else if(n % 2 ==0){
        console.log(`${n} is Even number`);

    }
    else{
        console.log(`${n} is odd number`);
    }
}

oddEven(22);
oddEven(8);
oddEven(7);
oddEven(-3);
oddEven("4");
oddEven(NaN);
oddEven("gf");