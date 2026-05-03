//if else statement

let age = 20;
if(age>=18){
     console.log(`Your eligible`);
} else{
     console.log(`Your not eligible`);
}    

//else if statement

let num = 5;
if (num%2==0){
     console.log(`${num} is even number`);    
} else if(num> 10){
     console.log(`${num} is positive number`);
}else {
     console.log(`${num} is odd number`);
}

//switch Statement

let day = 3;
switch (day) {
     case 1:
          console.log(`Monday`);
          break;
     case 2:
          console.log(`Tuesday`);
          break;
     case 3:
          console.log(`Wednesday`);
          break;
     case 4:
          console.log(`Thursday`);
          break;
     case 5:
          console.log(`Friday`);
          break;
     case 6:
          console.log(`Saturday`);
          break;
     case 7:
          console.log(`Sunday`);
          break;

     default:
          console.log(`Invalid Input`);
          break;
}