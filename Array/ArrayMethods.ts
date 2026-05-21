// //Array Methods 

// let testdata: number[] = [1, 2, 3, 4, 5];
// let fruits: string[] = ["Apple", "Orange", "Banana", "Kiwi", "Dragen Fruit"]

// //length 

// console.log("size of number Array: ", testdata.length);
// console.log("size of string Array: ", fruits.length);
// console.log("size of number Array: ", testdata);

// //PUSH
// testdata.push(6, 7);
// console.log("size of number Array After PUSH: ", testdata); //[1,2,3,4,5,6,7]

// //POP
// let removedfruit = fruits.pop();
// console.log(`removed element from last usig POP method:  ${removedfruit}`); //Dragen frui

// console.log("size of number Array After PUSH: ", fruits);

// //Shift

// let firstremoedNo = testdata.shift();
// console.log("removed by shoft method: " + firstremoedNo);

// //Unshift
// //=Add  single/multiple elements to the begining of the array

// //array.unshift(ele1, ele2...)

// fruits.unshift("Dragen Fruits", "Pine Apple");

// console.log(fruits);

// //Concate

// let updated = testdata.concat([8, 10], [11, 12]);
// console.log(updated);


// console.log(testdata);

// //concate Fruit

// let fr = fruits.concat(["cucumber", "papaya"])
// console.log(fr);

// //slice
// let extractedFruit = fruits.slice(1, 4);
// console.log(fruits);

// console.log(extractedFruit);

// console.log(fruits.length);

// //splice ()- 

// //fruits[]=[ 'Dragen Fruits', 'Pine Apple', 'Apple', 'Orange', 'Banana', 'Kiwi' ]

// let removedfr=fruits.splice(1,2);

// console.log("after sp[lice (1,2)" , fruits);
// console.log("removed fruit" , removedfr);

// //example 2:

// let addedFruits=fruits.splice(1,0,"guwva","lemon");
// console.log("added fruits after splice: ",addedFruits);
// console.log("array after splice: ", fruits);

// //index of 

// let indexOfFruit=fruits.indexOf("sdsdsd");
// console.log(indexOfFruit);


// //includes 

// let Isdisplaye= fruits.includes("aanar");
// console.log(Isdisplaye);

// filter
let scores=[12,13,14,15,16];
let newevenscore=scores.filter(score=> score%2==0)
console.log(newevenscore);

//map function 
let SquaredScores=scores.map(score=> score**2);
console.log(SquaredScores);

//sort - 

let Fruits=["Banana", "Apple", "Kiwi", "Mango", "Grapes"];
let sortedFruits=Fruits.sort();
console.log(sortedFruits);
