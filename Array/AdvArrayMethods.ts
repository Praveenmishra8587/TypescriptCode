//ForEach()-

//Example:1 get idnex of all the fruits along with value.

let fruits:string[] =['apple','banana','orange','mango','kiwi'];

for(let i in fruits){
    console.log(i, fruits[i]);
    
}
console.log("printing fruits with index unsing for ...each loop ......");

fruits.forEach(function(element,index) {
    
    console.log(`${index}, ${element}`);
});

//Example:2 get idnex of all the fruits along with value IN Upper Case

fruits.forEach(function(element) {
    
    console.log(element.toUpperCase());
});

//2. Map():

//example 3: get the square of all the numbers in an array [1,2,3] then result should be [1, 4,9]

let squareTest:number[]=[1,2,3,4];

let sqTest=squareTest.map(function(element){
    return (element + element)
})

console.log(sqTest);

//Filter ()
/*
let sqTest1=squareTest.filter (function(element){

    return (element %2 ==0)

})
console.log(sqTest1);
*/

// let sqTst2 = squareTest.filter(function(element){
//     return (element>=3)

// })
// console.log(sqTst2);

// //reduce ()

// let sqTest3 = squareTest.reduce(function(total,element){
//      return (total+element)
// })
// console.log(sqTest3);

//some ()

//Example : check array contains negative valie or not 


let hasNegativeValue=squareTest.some(function(element){
        return (element<0)
})
console.log(hasNegativeValue); //false

console.log("ceching the positive value in the array using some method");

let hasPositiveValue=squareTest.some(function(element){
        return (element>0)
})
console.log(hasPositiveValue); // true

//example : check all teh function are even are not 

//every()

let allnogreaterthan1= squareTest.every((element)=> element >1);
console.log("chcecking if all the elemnet are greater than 1 or not using every" , allnogreaterthan1);

const student =[{name:"praveen", scores:55}, {name:"Tom", scores: 21}, {name:"John", scores: 60}];

const filteredStudents = student.filter(student=>student.scores>=50);
console.log(filteredStudents);

const studentNames = filteredStudents.map(student=>student.name.toUpperCase());
console.log(studentNames);

filteredStudents.map(function(student,totalmarks){
   return totalmarks= totalmarks+student.scores ;
   console.log(totalmarks);
    
});
