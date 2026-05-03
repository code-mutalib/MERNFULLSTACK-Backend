function multiple(n) {
     if(n%3==0){
          console.log(`The ${n} is multiple of 3`);
     }else if(n%7==0){
          console.log(`The ${n} is multiple of 7`);
     }else{
          console.log(`The value is outside of scope`);
     }
}

multiple(14)