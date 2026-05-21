
let age: number = 12;
if (age >= 18) {
    console.log("you are elogible for Vote");
}
else {
    console.log("your are Minor and not eligible for Vote");

}

console.log("******* Odd/Even*********");


let num: number = 13;

if (num % 2 == 0) {
    console.log(`${num} number is even`);


} else {
    console.log(`${num} number is odd`);


}

//Nested if -else if ---

/*depanding upon marks display the grade
    marks >= 90 Grade A
    marks >= 75 Grade B
    marks >= 60 Grade C

    grade D

 */

console.log("********** if -else if- else if ***********");


let marks: number = 50;

if (marks >= 90 && marks <= 100) {
    console.log(` ${marks} Grade A`);

}
else if (marks <= 90 && marks >= 75) {
    console.log(` ${marks} Grade B`);

}
else if (marks <= 75 && marks >= 60) {
    console.log(` ${marks} Grade C`);

}
else {
    console.log(`${marks} Grade D`);

}
//console.log("************** browser selection****************");


// let browser: String = "sjv"

// if (browser == "chrome") {
//     console.log("chrome browser launched");


// }
// else if (browser == "edge") {
//     console.log("edge browser launched");
// }
// else if (browser == "firefox") {
//     console.log("firefox browser launched");
// }
// else if (browser == "safari") {
//     console.log("safari browser launched");
// }
// else {
//     console.log("Plz pass the ryt broswer");

// }

//Swicth case statement 
console.log("************** browser selection using Switch case ****************");

let browser: String = "chrome"
switch (browser) {
    case "chrome":
        console.log("chrome browser launched");
        break;
    case "edge":
        console.log("edge browser launched");
        break;
    case "firefox":
        console.log("firefox browser launched");
        break;
    case "safari":
        console.log("safari browser launched");
        break;

    default:
        console.log("plz pass the ryt browser ");
        break;
}
//switch case statement can also include an expression 

let v: number = 200, y: number = 10;

switch (v - y) {
    case 0:
        console.log("result is Zero");
        break;
    case 5:
        console.log("result is five");
        break;
    case 10:
        console.log("result is ten");
        break;


    default:
        console.log("result is something else");

        break;
}