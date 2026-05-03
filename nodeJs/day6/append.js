let fs = require("fs")

fs.appendFile("file.txt", "More..", (err)=>{
     if(err){
          console.log("Error",err);
     }else{
          console.log("Successfully done!");
     }
});
