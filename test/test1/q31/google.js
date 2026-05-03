let dns = require("dns")

dns.lookup("www.google.com",((err, result)=>{
     if(err){
          console.log("errr",err);
     }else{
          console.log(result);
     }
}))