function sum(num1 ,num2 )
{
    return num1+num2;
}

function sub(num1 ,num2 )
{
    return num1-num2;
}

function product(num1 ,num2 )
{
    return num1*num2;
}

function division(num1 ,num2 )
{
    return num1/num2;
}

function mode(num1 ,num2 )
{
    return num1%num2;
}


const readlie = require("readline");
const rl = readlie.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the first number: ", function(a){
    rl.question("Enter the second number: ", function(b){
        rl.question ("Enter an operator: ", function(c){

            a=Number(a);
            b=Number(b);
           
            
if(c=='+')
{
    console.log("result: ", sum(a,b))
}

else if(c=='-')
{
    console.log("result: ", sub(a,b))
}

else if(c=='*')
{
    console.log("result: ", product(a,b))
}

else if(c=='/')
{
    console.log("result: ", division(a,b))
}

else if(c=='%')
{
    console.log("result: ", mode(a,b))
}

else{
    console.log("INVALID OPERATION!!")
}

rl.close();

        
        });
    });
});



// if(c=='+')
// {
//     console.log("result: ", sum(a,b))
// }

// else if(c=='-')
// {
//     console.log("result: ", sub(a,b))
// }

// else if(c=='*')
// {
//     console.log("result: ", product(a,b))
// }

// else if(c=='/')
// {
//     console.log("result: ", division(a,b))
// }

// else if(c=='%')
// {
//     console.log("result: ", mode(a,b))
// }