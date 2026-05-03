let fs = require("fs")

console.log("first");
fs.readFile("file.txt", "utf-8", (err,data)=>{
     (err) ? console.log(err) : console.log(data);;
})
console.log("second");

display=(val)=>{console.log(val);}

let add = function(a, b){
     let result = a+b;
     display(result)
}


add(100,20)