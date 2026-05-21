let a:number=20, b:number=30;
console.log("******* Arithematic Operators*******");
//Arithematic Operators 
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(5**2);

//Assignment Operators
console.log("******* Assignment Operators*******");


a=10;
b=5;
//console.log( a=a+b);
// shortcut --> a+=b;

console.log(a+=b);
console.log(a-=b);
console.log(a*=b);
console.log(a/=b);
console.log(a%=b);

//Relational Operators 

console.log("******* Relational Operators*******");
// > < >= <= == != ===

a=4;
b=4;
console.log(a>b); //false
console.log(a<b);//true
console.log(a>=b);//false
console.log(a<=b);//true
console.log(a==b);//false
console.log(a!=b);//true

//diff b/w == & === 
console.log("***** == & === *******");

let num1:any = 13;
let num2:any="13"

console.log(num1==num2);//true
console.log(num1===num2);//false

//logical operators (&& || !)
console.log("********* Logocal Operators***************");

let b1:boolean=true;
let b2:boolean=false;

console.log(b1&&b2);//false
console.log(b1||b2);//true
console.log(!b1);//false
console.log(!b2);//true

//combinarion of Logical and relational operators 
console.log("********* combinarion of Logical and relational operators ***************");

console.log(20>10 && 10>5);//true
console.log(10<20 || 5>10);//true











