let fs = require("fs");

fs.writeFile("myfile.txt", "Abdul Mutalib", (err) => {
     if(err){
          console.log(err);   
     }else{
          console.log(`sucess`);
     }    
});