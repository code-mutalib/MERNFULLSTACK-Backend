let fs = require("fs")

// fs.writeFile("demo.txt", "utf-8", (err)=>{
//      if(err){
//           console.log(`Error founded ${err}`);
//      }else{
//           console.log(`File Created successfully!`);
//      }
// })

fs.unlink("demo.txt", (err)=>{
     if(err){
          console.log(`Error Founded ${err}`);
     }else{
          console.log(`File deleted`);
     }
})