const fs = require('fs')

// fs.writeFileSync("message.txt", "Hello!, this is message.txt")
// console.log(data);
// const data = fs.readFileSync("message.txt", "UTF-8");

fs.appendFileSync("message.txt", "...More");

fs.unlink("message.txt") 