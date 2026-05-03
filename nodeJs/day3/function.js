let a = 10;
b= 5;

//Function Defination
function add(){
     console.log(a+b);
}
function sub(){
     console.log(a-b);
}
function mul(){
     console.log(a*b);
}
function div(){
     console.log(a/b);
}

add()
sub()
mul()
div()

//Function Expression
let Add = function(){
     console.log(a+b);
}
let Sub = function(){
     console.log(a-b);
}
let Mul = function(){
     console.log(a*b);
}
let Div =  function(){
     console.log(a/b);
}

Add()
Div()
Sub()
Mul()

//Arrow Function

let x = 20,
y= 10;

let Addition=()=>{
     console.log(x+y);
}
let Substraction=()=>{
     console.log(x-y);
}
let Multiply=()=>{
     console.log(x*y);
}
let Division=()=>{
     console.log(x/y);
}

Addition()
Substraction()
Multiply()
Division()