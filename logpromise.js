const login = new Promise((resolve, reject) => {
    let username = "vignesh";
    let password = "12345";

    if (username === "vignesh" && password === "12345") {
        resolve("Login successful");
    } else {
        reject("Invalid password");
    }
});

login
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });
