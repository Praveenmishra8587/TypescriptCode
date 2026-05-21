//Arrays 

//Arrproch : 

let names: string[] = [];

names[0] = "PM";
names[1] = "tom";
names[2] = "plam";
names[3] = "jam";
console.log(names);
console.log("******** Print using For Loop**********");

console.log(names.length);

//  for(let i=0; i<names.length; i++){
//     console.log(names[i]);

//  }

console.log("******* using generic way  ***********");

//Approch : using the generic Array <t> type

let empNames: Array<string> = ["Praveen", "Mohan", "Mike", "Randy"];
console.log(empNames);

let empIDs: Array<number> = [101.102, 103, 104];
console.log(empIDs);


let data: Array<String | number> = ["john", 101, "Tom", 102, "PoM", 107];
data.push("jfdfjsdjf");
console.log(data);

let dat1: Array<any> = ["john", 198, true, 12.22, null];
console.log(dat1);
console.log(dat1.length);

// for (let j = 0; j < dat1.length; j++) {

//     console.log(dat1[j]);

// }
//Eample 3: Interating using   for ... In Looop
for (let k in data) {
    console.log(data[k]);

}
//Eample 3: Interating using   for ... Of  Looop
console.log("****** for Of Loop *******");


for(let alpha of dat1){
    console.log(alpha);
    
}

// Example 4: passing an Array to a function
//search an element i an array using function

function search(ele:number, arr:number[]):boolean{
    for(let i=0; i<arr.length; i++){
       if( arr[i] ===ele){
        return true; // ele found
       }
    }
    return false;
}
console.log("(***** Array in function *********");


let arr:number[] = [10,20,30,40,50];
console.log(search(30, arr));
console.log(search(100, arr));


//Example 5: A functions Takes an Array and return an array 
function capitalizeWords(arr:String[]):String []
{
    let result:String []=[];

    for( let i=0; i<arr.length; i++){
      result[i]  = arr[i].toUpperCase();
    }
    return result;
}

let words:string[]=["hello", "my", "name", "is", "Praveen"];

console.log(capitalizeWords(words));

