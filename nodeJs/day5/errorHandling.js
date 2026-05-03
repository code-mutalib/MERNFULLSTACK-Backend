console.log(`Hello`);
// console.lo('hii');
// console.log("sorry");

//For handling errors in Node.js, we use try...catch blocks
try{        //try is used to test a block of code for errors
     console.lo('Hii'); //This line has an error (console.lo instead of console.log)  
}catch(error){   //catch is used to handle the error
     console.log('The site is down'); //custom error message
     console.log(error.message); //shows the error in error object
} 

console.log(`Good Morning`);


//try...catch is must be used if the function is asyncrounous 
//async await + try...catch ---> for asyncrounous 