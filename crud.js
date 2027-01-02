let students = [{
    id:1,
    name: "vignesh",
    age:24
}];

const createStudent=(name, age)=>{
    let newStuden = {
        id : Date.now(),
        name : name,
        age : age
    };

    students.push(newStuden);
}

createStudent("Seth", 35);

console.log(students);