
//Steps1: write a signature of the function
//step2: implimentation of function
//step3: calling function

/*
function getInfo(id: number): string;
function getInfo(name: string): string;

function getInfo(param: number | string): string {
    if (typeof param === "number") {
        return (`User ID is: ${param}`);
    }
    else {
        return (`User Name is: ${param}`);

    }

}
console.log(getInfo(101));
console.log(getInfo("PM"));
*/

//Example 2: Different Noumber of parameter 
/*
function add(a: number, b: number): number;
function add(a: number, b: number, c: number): number;

//implimentation
function add(a: number, b: number, c?: number): number {
    if (c != undefined) {
        return a+b+c;

    }
    else{
        return a+b;
    }

}
console.log(add(10, 20));
console.log(add(30, 40,50));
*/

//Example 3: different Return type

function processInput(input:string):string;
function processInput(input:number):number;

function processInput(input:string | number): string | number
{
    if(typeof input === "string"){
        return input.toUpperCase();
    }
    else{

    }return input*2

}
console.log(processInput("iiui"));
console.log(processInput(2));