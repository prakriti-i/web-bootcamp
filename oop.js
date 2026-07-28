//object
const student ={
    name: "Prakriti",
    age: 20,
    address: "Pokhara",   // attributes
    greet: ()=>{
        console.log(`Hello ${student.name}`)    //arrow function does not supports this
    },   //method

}
student.greet();
console.log(student.name);


//user input


