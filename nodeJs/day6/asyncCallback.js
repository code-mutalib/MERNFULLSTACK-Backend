let fs = require("fs")

console.log("one");
// fs.readFile("file.txt", "utf-8",(err,data)=>{
//      console.log(data);
// })
fs.readFile("file.txt", "utf-8", (err,data)=>{
     if(err){
          console.log(err);
     }else{
          console.log(data);
     }
})
console.log("two");
