

//callBAck Function


//Function that takes callback function as an parameter
function greet(name:string, smg:(messagea:string)=> void)
{
    console.log(name);
    smg("hello");
    
}
//callback function
function showmessage(messagea:string){
    console.log(messagea)
}
//calling the function by passing the callback function
greet("John",showmessage);

//Example 2: 

function displayResult()
{

}