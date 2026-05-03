let fs = require("fs")

fs.writeFile("file.txt", "Hello!... WriteFile", (err)=>{
     if(err){
          console.log("error",err);
     }else{
          console.log("Successfully done");
     }     
})