let dns = require("dns")

dns.lookup("www.w3schools.com",((err, result)=>{
     if(err){
          console.log("errr",err);
     }else{
          console.log(result);
     }
}))