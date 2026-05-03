let dns = require("dns")

dns.lookup("www.ndtv.com",((err, result)=>{
     if(err){
          console.log("errr",err);
     }else{
          console.log(result);
     }
}))