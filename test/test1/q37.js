// write a program to find your name is present in given file or not

let fs = require("fs");
fs.readFile("file.txt", "utf-8", (err, data) => {
     if(err){
          console.log(err);
     }else{
          if(data.includes("Abdul Mutalib")){
               console.log("Name is present in the file");
          }else{
               console.log("Name is not present in the file");
          }
     }
});  