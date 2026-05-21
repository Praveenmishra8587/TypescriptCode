//tuple

let persion:[string, number] = ["John", 2];

//Example: 2 tuple with multiple value 

let test1:[string,number,boolean,number,string]=["john", 101,true,990,"pipip"];
console.log(test1);


//Example 3: Iterating over a tuple using a traditionla For loop

for(let i=0;i<test1.length;i++)
{
    console.log(test1[i]);
    
}
console.log("*** for Of Loop***********");

for(let alpha of test1){
    console.log(alpha);
    
}
console.log("*** for in Loop**********");

for(let j in test1){
    console.log(test1[j]);
    
}

//Example:6 : Tuple Array (Array of tuple)

let studenet:[number,string][]=[[101, "praveen"], [101, "Tom"], [103, "John"], [104, "Millar"]];

console.log(studenet.length);

//extract specific tuple
console.log("=========extract specific tuple =========");

console.log(studenet[0]);
 let tp = studenet[0];
 console.log(tp[0]);
 console.log(tp[1]);
 
 

//extract entire tuple
console.log(studenet);

