console.log("Hello World");
console.warn("I am throwing a warning");
//this is a comment
/*this is
a multiline  comment*/

let name1 = "I am a robot" //local
var name2 ="I am a robot" //global
const name3= "I am constant"
let name= "Prakriti"
console.log("name: ", name);

name=5;
console.log("name: ", name);

//condition
console.log(1=="1"); //true: checks only value
console.log(1==="1")  //false: checks value as well as type

//arrow function
const subtractMethod = (num1, num2)=>{
    return num1-num2;
}

s= subtractMethod(3,1);
console.log(s);

//otp generation method
function otp(){
    return Math.floor(Math.random()*10000);  //math.random:generates a random number    and     math.floor: removes decimal part from the randomly generated number
}

console.log(otp());




//assignment
/*
4 ota methods input output function call
*/


//website: CheatSheets for developers



const arrayNumber = [1,2,3,4,5];  //arrayNumber : camel case    ArrarNumber: pascal case    array_number: snake case



