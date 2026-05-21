

export class calculator
{
    constructor();
constructor(a:number, b:number);

constructor(a?:number, b?:number){
    if(a!==undefined && b!==undefined){

    
        console.log("Sum of a & b: ",(a+b));
    }
    else{
        console.log("default constructor called.............");
        
    }    
}

//Method overloading

add(a:number, b:number):number;
add(a:number, b:number,c:number):number;

add(a:number,b:number, c?:number):number{

    if(c!==undefined){
       //console.log("sum of a+b+c is: ",(a+b+c));
        return a+b+c;
    }
    else{
        //console.log("sum of a+b+c is: ",(a+b));
          return a+b;
    }
}

}
//Usages
//constructor overloading
let c1 = new calculator(10,20);

//Method overloading 

console.log(c1.add(10, 80));
console.log(c1.add(1, 2,3));

