let fs = require("fs");

//write a program to perform CURD operations on file using async await key word

async function create() {
          const data = await fs.writeFile("async.txt", "Async file", ((err)=>{
               if(err){
                    console.log(err);   
               }else{
                    console.log(`success`);
               }
          })
     )
     // console.log(data);     
}

create()

