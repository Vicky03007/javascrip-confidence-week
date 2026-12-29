const transaction = new Promise((resolve, reject) =>{
    let balance = 4000;
    let amount = 5000;

    if(balance >= amount){
        resolve("Transaction successful");
    }else{
        reject("Insufficient balance");
    }
});

transaction
        .then((result)=>{
            console.log(result);
        })
        .catch((error)=>{
            console.log(error);
        })