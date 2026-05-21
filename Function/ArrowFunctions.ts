//Arrow Functions/Lamda Function
/* Lambda refers to anonymous functions in programming.
Lambda functions are a concise mechanism to represent anonymous functions.
These functions are also called as Arrow functions.
There are 3 parts to a Lambda function.
1. Parameters - A function may optionally have parameters
2. The fat arrow notation/lambda notation (=>) - It is also called as the goes to operator
3. Statements - represent the functions instruction set
Syntax:
let variable = (parameters) =>
{
    // block of code
}
variable();
*/

//Example :1 Arrow Functions with No parameter and nO return type
// let test=(a:number, b:number):number =>
// {
//    return a+b;

//     console.log("Hello .. welcome");

// }
// console.log(test(10,20));

// //Example :2 Arrow Functions with implicit return type

// let test1=(a:number, b:number):number => a+b;
// let test2=(a:number, b:number):number => a*b;

// console.log(test1(10,20));
// console.log(test2(30,40));

//Example :2 Arrow Functions with implicit return type

let displaydetails = (id: number, name: string, mailId?: String): void => {

    console.log("ID:", id);
    console.log("name:", name);
    if (mailId !== undefined) {
        console.log("EmailID:", mailId);


    }

}
displaydetails(123, "Praveen", "praveen@gmail.com");
displaydetails(545, "Tom");

////Example :3 Arrow Functions with default parameter

let calculateDiscount1 = (price: number, rate: number = 0.50): void => {

    let discount: number = price * rate;
    console.log("the discount is : ", discount);

}
calculateDiscount1(5);
calculateDiscount1(5, 0.30);
