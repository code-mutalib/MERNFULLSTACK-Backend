//For loop
for (let i=1; i<=5; i++){
     console.log(i);
}


//While loop
let j=1;
while(j<=10){
     console.log(j)
     j++;
}

//Do While loop
let k=1;
do{
     console.log(k);
     k++;
}while(k<=5);

//for of loop
let arr = [10,20,30,40,50];
for(let val of arr){
     console.log(val);
}

//for in loops
let obj={
     name : "Abdul Mutalib",
     age : 20,
     empId : 1609,
}
for(let key in obj){
     console.log(key, obj[key]);
}