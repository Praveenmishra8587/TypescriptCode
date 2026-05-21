//Named Function: 

function display(): void {
    console.log("No param no return ");

}
display();

function addNo(x: number, y: number) {
    return x + y;
    console.log("w/ param and w/ return");

}
let res: number = addNo(2, 3);
console.log(res);

function addNos(...nums: number[]) {
    let i;
    let sum: number = 0;

    for (i = 0; i < nums.length; i++) {
        sum = sum + nums[i];
    }
    console.log("Sum of the numbers", sum);

}
addNos(1, 2);
addNos(1, 2, 3);
addNos(1, 2, 3, 4);

// named function with Rest parameters - Multiple Types

function findElement(...element: (number | String)[]): number {
    return element.length;

}
console.log(findElement(3, "PM", 6, "John", "Tom"));

//Named Function with optional Parameters

function displayDetails() {

}
//Example: 5 - Named function with optional Parameters
console.log("****************************************");


function Test(id: number, name: string, mailId?: String): void {

    console.log("ID:", id);
    console.log("name:", name);
    if (mailId !== undefined) {
        console.log("EmailID:", mailId);


    }

}
Test(123, "Praveen", "praveen@gmail.com");
Test(545, "Tom")

//Example 6: named function with efault Parameters
console.log("******************* Discount *********************");

function calculateDiscount(price:number, rate:number=0.50){

    let discount:number=price*rate;
    console.log("the discount is : ", discount);
    
}
calculateDiscount(5);
calculateDiscount(5,0.30);