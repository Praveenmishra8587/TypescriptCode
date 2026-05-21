
/* 
public
private 
protected

 */

class Person {
    public name: string; //public propert
    protected age: number;// with the class and in clid class
    private ssn: number; // only within the class

    constructor(name: string, age: number, ssn: number) {
        this.name = name;
        this.age = age;
        this.ssn = ssn;
    }
    displyInfo() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.ssn);


    }

}

class Employee extends Person {
    private empId: number;

    constructor(name: string, age: number, ssn: number, empId: number) {
        super(name, age, ssn)
        this.empId = empId;
    }
    showEmpDetails() {
        console.log(this.name);//public 
        console.log(this.age);//protected
        // console.log(this.ssn);//ssn is private only accessible within the class
         console.log(this.empId);
         
    }
}

let emp =new Employee("John",23,23232434,901523);
emp.displyInfo();
emp.showEmpDetails();
