//Inheritance 

//parent class
class Car {
    name: string;
    color: string;
    model: string;

    constructor(name: string, color: string, model: string) {
        this.name = name;
        this.color = color;
        this.model = model;
    }

    start() {
        console.log("car start");

    }
    stop() {
        console.log("Car stop");

    }
    displayInfo() {
        console.log(`${this.name}, ${this.color},${this.model}`);

    }
}

class Honda extends Car {
    year: number;
    constructor(year: number, name: string, color: string, model: string) {
        super(name, color, model);
        this.year = year;
    }

    autoBreak() {
        console.log("Honda- Breaking system");

    }

    yom() {
        console.log(`YOM: ${this.year} ${this.name} ${this.color} ${this.model}`);

    }
    //method overriding 
    start() {
        console.log("Honda start");


    }
}

// Child 2 

class BMW extends Car{

    year:number;

    constructor(year: number, name: string, color: string, model: string){
        super(name,color,model)
        this.year=year;
    }
    
     yom() {
        console.log(`YOM: ${this.year} ${this.name} ${this.color} ${this.model}`);

    }
    start() {
        console.log("BMW ---- Started");
        
    }

}


//Usages:

//Create Honda Object 

let honda =new Honda(2005,"AMAZE","Red","MT");

console.log(honda.name);
console.log(honda.color);
console.log(honda.model);

honda.start();
honda.stop();
honda.displayInfo();
honda.yom()
honda.autoBreak();

console.log("----------------------------");

//BMW - class 2 child
let bmw = new BMW(2025, "BMW X1","Yellow","XL1111")

bmw.start();
bmw.yom();
bmw.stop();
console.log("----------------------------");
// 
//parent class varibale Holding child class 
let car:Car =new Honda(2005,"AMAZE","Red","MT");

car.start();
car.displayInfo();
//