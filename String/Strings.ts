
//string : 

let str:string='with single Quote';
let str1:string="WITH DOUBLE QUOTE!";
let str2:string='with backtick';

console.log(str);
console.log(str1);
console.log(str2);

//when to sue backtick

let num:number=10;

console.log("number is :", num);//valid
console.log(`number is : ${num}`); //value 

//String metnod :

//1. length 

console.log(str.length);

//to uppercase and To Lowercase

console.log("To upper case: ", str.toUpperCase()); //
console.log(str1.toLowerCase());//

//chatAt() & indexof()

console.log(str.charAt(5));// s
console.log(str1.indexOf("D")); //

//sustring(
//WITH DOUBLE QUOTE"

console.log(str1.substring(5,11));

//includes 
console.log(str1.includes("QUO"));

//startsWith & endsWith 

console.log(str1.startsWith("WITH"));
console.log(str1.endsWith("!!"));

//replace

console.log(str1.replace("DOUBLE", "DOUBLEEEEE"));

//SPIT 

console.log("*** split *****");

let str4:string="   abec@gmail.com,praveen   ";

let arr=str4.split(",");
console.log(arr);

console.log(arr[0]);
console.log(arr[1]);
//trim 
console.log("*** trim *****");


console.log(str4.trimStart());
console.log(str4.trimEnd());
console.log(str4.trim());

//concate
console.log("===== concoate=========");

console.log(str1.concat(str4).concat(str1.concat(str2)));
console.log("welcome to TS ".concat(str1));




