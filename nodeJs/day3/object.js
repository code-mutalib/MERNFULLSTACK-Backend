//Object

let obj={
     name : "Abdul Mutaib",
     age : 20,
     empId : 1609,
     city : "Nanded"
}
console.log(obj);

//Dot Notation
console.log(obj.name);
console.log(obj.age);
console.log(obj.empId);
console.log(obj.city);

//ES-6 Destructuring
let {name, age, empId, city} = obj;
console.log(obj);