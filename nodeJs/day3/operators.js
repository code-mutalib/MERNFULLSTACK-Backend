//operators
let a = 10;
let b = 5;
console.log("a + b =", a + b); // Addition
console.log("a - b =", a-b);
console.log("a*b=", a*b);
console.log("a/b=", a/b);
console.log("a % b =", a % b); 

//Increment and Decrement
console.log("a++ =", a++);
console.log("b++ =", b++);

console.log("a-- =", a--);
console.log("b-- =", b--);

//Assignment Operators
let c = 20;
c+= 5;
console.log(c);
c-= 5;
console.log(c);
c*= 2;
console.log(c);
c/= 2;
console.log(c);

//Relational Operators
console.log(a>b);
console.log(a<b);
console.log(a<=b);
console.log(a>=b);

//Ternary Operator
let age = 25
let val = (age>18) ? 'eligible ' : 'not eligible' ;
console.log(val);