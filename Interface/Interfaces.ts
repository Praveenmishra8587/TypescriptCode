//Interface 

// interface Usmedical{
//     Pname:string;
//     Page:number;

// }

// let patent:Usmedical={
//     Pname:"John",
//     Page:23
// }

// console.log(patent.Pname);
// console.log(patent.Page);

// //optional properties
// console.log("-----------  optional properties ---------------");

// interface Employee{
//     eid:number;
//     ename:string;
//     edept?:string //optional properties 
// }

// let emp:Employee={
//     eid:101,
//     ename:"John",
//     //edept:"testing"
// }

// console.log(emp.eid);
// console.log(emp.ename);
// console.log(emp.edept); // undefined if the optional param is not assigned 

// //ReadOnly - to prevent the modification

// interface Book{
//     title:string;
//    readonly isbn:string;
//    display():void; // abstract method
// }

// let b1:Book={
//     title:"learn playwright",
//     isbn:"123-ABC",
//     display() {
//         console.log(b1.title, b1.isbn);
        
//     }
// }

// console.log(b1.title);
// console.log(b1.isbn);
// b1.display();

// console.log("==========After changing==========");

// b1.title="learn typescript";
// console.log(b1.title);
// //b1.isbn="14333-BVC"

// //Example: 4 : Extending Interface 
// console.log("============== Extending Interface   ================");


// interface Animal{
//     name:string;
// }

// //Child Interface
// interface Dog extends Animal{
//     color:string;
// }
// let myDog:Dog={
//     name:"bruno",
//     color:"black"
// }

// console.log(myDog.name);
// console.log(myDog.color);

//Example : 
/*
class -class = extends
interface - interface = extends
class - interface - impliments 
interface - class = impliments 
 */

interface Animal{
    name:string;
    sound():void;
}

class Dog implements Animal{
    name:string; // inherited from Animal interface 
    color:string // OWN property 

    constructor(name:string, color:string)
    {
        this.name=name;
        this.color=color;
    }
      sound():void{
         console.log("bhwwww Bhowwwww");  
    }
    
}

let pet =new Dog("Tommy", "Black");
console.log(pet.name);
pet.sound();
console.log(pet.color);


