//Variable
//Keyword = var, let,const


//Example: 1. var

function varScope(){
    if (true) {
        var msg="Hello world";
        //console.log(msg);
    }
    console.log(msg);
}
varScope();
function blockScope(){
    if (true) {
        let meg="hello let";
        const greet="hello Const"
        console.log(meg);
        console.log(greet);
        
    }
   // console.log(meg); // we can not access outseide the block scope
}
blockScope();

console.log("---------------------------");

var x;
console.log(x);//undefined 

x=30;
console.log(x);

console.log("-----const-------");

const z=80;
console.log(z);

console.log("------Re-declarion--------");

var city="New Delhi";
var city="Bengaluru";
console.log(city);

/* let name1="pm";
let name1="cm";
console.log(name1); */

// Re- in

