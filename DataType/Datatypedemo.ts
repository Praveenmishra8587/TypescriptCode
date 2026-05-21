/* //1. Nmber Type

let age:number=25;
let price=25.5;
let big=23232323232;
console.log("age: ",age);
console.log("price is : ",price);
console.log("big: ",big);

console.log(typeof(big));

let firstName:String="John";
let LastName:String='Kenedy';

//Print hello John Kenedy

let greeting:string=`Hello ${firstName} ${LastName}`;
console.log(greeting);

//3.Boolean
let isStudent:boolean=true;

let hasJob:boolean=false;

console.log("Is student?", isStudent);
console.log("has job?", hasJob);

//Null & Undefined 
let emptyVlaue:null=null;
let notAssigned:undefined=undefined;

// let price1:number;
// console.log(price1);

//5.Any

let value:any="welcome";
value=100;
value=true;

//UNION 

let id:number | String |boolean;

id="ABC123";
console.log(id);

id=1234;
console.log(id);

id=true;
console.log(id);

//VIOD:

function show():void{
    console.log("welcome");
    
}
show();

function show1():String{
    return("welcome");
} */

//parameterized valie 

function sum(x:number,y:number):number
{
    return(x+y);

}
let res:number=sum(10,40);

console.log(res);

