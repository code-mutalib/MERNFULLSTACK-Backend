// Array examples
const fruits = ['apple', 'banana', 'cherry'];
console.log(fruits);

// Accessing elements using index
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

//Using for of loop 
for (let key of fruits){
     console.log(key);
}

//ES=6 Destructuring
let [first, second, third] = fruits;
console.log(first);
console.log(second);
console.log(third);

//Modifying array elements
fruits[1] = 'blueberry';
console.log(fruits);

//Array Methods
fruits.push('orange');
console.log(fruits);
fruits.pop();
console.log(fruits); 
fruits.unshift('mango'); 
console.log(fruits);
fruits.shift();
console.log(fruits);

console.log(fruits.length);

fruits.splice(1, 1, 'kiwi'); // at index 1, remove 1 element and add 'kiwi'
console.log(fruits);

let fruit = fruits.slice(1, 2); 
 // storing in a variable 
console.log(fruit);

let index = fruits.indexOf('cherry');
console.log(index);