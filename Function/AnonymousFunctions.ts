//Anonymous function

//Example:1 : 
/*
let msg=function():String{
return "Hello"
}
console.log(msg());
*/

//Example: 2 Anonymous function with parameter

let multiply=function(a:number, b:number):number{

    return a*b;

}  
console.log(multiply(10,20));

function SayHello(){
    return "Hello I am John";
}
console.log(SayHello());

let fruit: string[] = ["apple", "banana", "orange", "mango", "kiwi"];
fruit.splice(1,2);
console.log(fruit);
fruit.splice(1,2,"grapes", "watermelon");
console.log(fruit);

fruit.forEach((fruit, index)=>{
    console.log(`${index}:${fruit}`);
    
}
);

