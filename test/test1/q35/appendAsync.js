let fs = require("fs")

/*update */

async function update() {
     const data = await fs.appendFile("async.txt", "update", ((err)=>{
     if(err){
          console.log(err);
     }else{
          console.log(`Success`);
     }
     }))
     
}


update()