let fs = require("fs")

async function unlink() {
     const data = await  fs.unlink("async.txt", (err)=>{
          if(err){
               console.log(err);
          }else{
               console.log(`Delete`);
          }
     })
     // console.log(data);
}

unlink()