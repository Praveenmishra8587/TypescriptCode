//Class
//
import { calculator } from "./Overloading";

class student {
    readonly studentId: number;
    studentName: string;
    email?: string;
    static schoolName: string = "GD Goinka";

    constructor(sid: number, sname: string, email?: string) {
        this.studentId = sid
        this.studentName = sname;
        this.email = email;
    }

    displayInfo(): void {
        console.log("student ID", this.studentId);
        console.log("student Name", this.studentName);
        console.log("School Name: ", student.schoolName);
        

        if (this.email) {
            console.log("Email", this.email);

        }
        else {
            console.log("Email is not provided");

        }

    }

    //Static method

    static changeSchoolname(newName: string): void {
        student.schoolName = newName;

    }
}

//Usages

let s1 = new student(101, "John", "john11@gmail.com");
let s2 = new student(101, "Tom");

//display student info

s1.displayInfo();
console.log("-------------------------------");
s2.displayInfo();
//chnage the school name using static method
student.changeSchoolname("kids play school");

console.log("-------------------------------");

//try to modify the student ID - readonly property and staic propert changed name
//s1.studentId=1111;
// s1.email = "iamjohn@gail.com"
 s1.displayInfo();


