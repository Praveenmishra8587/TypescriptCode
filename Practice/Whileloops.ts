let i=1;
let sum:number=0;
while (i<=10) {
 sum= sum+i;
    i++;
}
 console.log(sum);   
//factorial of number - factorial is product of all possitive integer from 1 

let num1= 5;
let factorial=1;

while(num1>0){
    factorial = factorial*num1
    num1--;

}
console.log("factorail of the number is",factorial);
//prime noumber 

let prime = 4;
while(prime>0){
    if(prime%2 ===0){
        console.log("is not prime noumber", prime);
        
    }
    else{
        console.log("Is prime noumber", prime);
        
    }
    break
}

//largest digit in a given noumber 

for (let k=1; k<=10; k++){
    if(k%2 ===0 || k%5 ===0){
        console.log(k);
    }
}

