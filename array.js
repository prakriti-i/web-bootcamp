const s=["ices", "aaa", "bbb"];

// for (let i=0; i<10; i++)
// {
//     console.log(i);
// }

// do{
//     console.log(i);
//     i++;
// }while(i<10);

// Array methods
// 1. push : add at last
// 2. pop : remove from last
// 3. shift  : remove from start
// 4. unshift : add at start

const studentList= ["ram", "hari", "gopal", "mohan"]
console.log("initial:", studentList)

studentList.push("shyam")
console.log("Push:", studentList)

studentList.pop()
console.log("Pop:", studentList)

studentList.unshift("shyam")
console.log("Unshift:", studentList)

studentList.shift()
console.log("Shift:", studentList)

studentList[2]= "gopi"
console.log(studentList)



//other methods:
//1. forEach
//2. map
//3. filter
//4. reduce

studentList.forEach((varlue)=>{
});


const newStudentList = studentList.map((value)=>{
    return value +" wrc";
});
console.log(newStudentList);

const innerFunction = (value)=>{

}

const newsStudentList = studentList.map((value,index)=>{
    return value +"wrc" + ", index:" + index;
});
console.log(newsStudentList);

function mapValue(value, index){
    return value +" wrc" + ", index:" + index;
}
console.log(mapValue("ram", 0));
mapValue("hari", 1);

console.log("New List:", newsStudentList)


//Filter
const evenNumber=[1,2,3,4,5,6,7,8,9].filter((value)=>{
    return value % 2== 0;
});
console.log("Even numbers: ", evenNumber);


//reduce method
const total = [1,2,3,4,5,6,7,8,9].reduce((total, value)=>{
    return total + value;
});
console.log("Total: ", total);