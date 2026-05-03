let fs = require("fs");

//write a program to perform CURD operations on file using callbacks
fs.writeFile("file.txt", "Hello", (err) => {
     if(err){
          console.log(err);
     }else{
          console.log(`sucess`);
     }
});

fs.readFile("file.txt", "utf-8", (err, data) => {
     if(err){
          console.log(err); 
     }else{
          console.log(data);
     }
});

fs.appendFile("file.txt", " World", (err) => {
     if(err){
          console.log(err);
     }else{
          console.log(`sucess`);
     }
});

fs.unlink("file.txt", (err) => {
     if(err){
          console.log(err);
     }else{
          console.log(`file deleted sucessfully`);
     }
});