
// super() - to invoke the Parenet clas constructor 
//super - to invote the parent class method

class Parent {
    num: number = 10;

    constructor() {
        console.log("Parent class constructor...");

    }
    display() {
        console.log("Parent class method --- display method");

    }
}

class child extends Parent {
    num: number = 20;
    constructor() {
        console.log("child clas constructor....");
        super(); // this will call parent class constructor (must be called )

    }
    show() {
        /* console.log(super.num); -- we can not access the Parent class varibale in the 
        child class using Super keyword but in java it is possible */
        
        console.log(this.num);
        
        console.log("child class - --- show method");

    }
    //overridded method
    display() {
        super.display();
        console.log("This is display method from child class");

    }
}

let ca1= new child();
ca1.show();
ca1.display();