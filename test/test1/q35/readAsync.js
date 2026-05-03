let fs = require("fs")

async function read() {
     const data = await fs.readFile("async.txt", "utf-8", ((err,data)=>{
     if(err){
          console.log(err);
     }else{
          console.log(data);
     }
     }))
}

read()