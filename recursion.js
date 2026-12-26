function count(number){
    if(number === 0){
        return;
    }
    console.log(number);

    count(number - 1);
}

count(8);