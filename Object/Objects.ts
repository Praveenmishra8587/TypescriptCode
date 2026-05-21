// // Using Object type 

// let employee={
//     name:"John",
//     age:30,
//     salary:50000,
//     job:"Eng",

//     getDetails:function(){
//       // console.log(this.name, this.age,this.salary,this.job);
//         return `the name of employee is ${this.name} and his age is ${this.age} and his salary is  ${this.salary}`
//     }
// }
// console.log(typeof employee);

// //Accessing the Object : 

// console.log(employee.name);
// console.log(employee.age);
// console.log(employee.salary);
// console.log(employee.getDetails());

// // Using the bracket 

// console.log(employee["name"]), employee["salary"];
// //accesing method using the brackets 
// console.log(employee["getDetails"]());

// //modify the value 

// employee.age=40;

// console.log(employee.age);

// console.log("======= Inline Oject Type ========");

// let student:{
//     name:string,
//     age:number,
//     grade:string,
//     getSummary: ()=> string
// } =
// {
//     name:"Tom",
//     age:12,
//     grade:"A",

//     getSummary: function() {
//         return `the name of the student is ${this.name} and the age is ${this.age} and his grade is ${this.grade}`
//     }
// }

// console.log(student.name, student.age, student.grade);

// console.log(student.getSummary());

// Using the Type alliases 
type product = {
    name: string,
    price: number
    getInfo: () => string

};

let book1: product =
{
    name: "Java",
    price: 3000,
    getInfo: function () {
        return ` the book name is ${this.name} and the price is ${this.price}`
    }

}
let book2: product =
{
    name: "python",
    price: 4000,
    getInfo: function () {
        return ` the book name is ${this.name} and the price is ${this.price}`
    }

}

console.log(book1.getInfo());
console.log(book2.getInfo());


// class

class Person {
    name: string;
    firstname: string;
    lastName: string;
    
     constructor(name: string, firstname:string, lastname:string) {
        this.name = name;
        this.firstname=firstname;
        this.lastName=lastname;
    }

    getFullName(): string {
        return `name ${this.name} ${this.firstname} ${this.lastName}`
    }
}
 //object creation
let Person1 = new Person("parveen", "kumar", "mishra");
console.log(Person1);
let Person2 = new Person("naveen", "kumar", "jha");
console.log(Person2);
