let fs = require("fs");

// fs.writeFileSync('file.txt', 'Hello World');

// const data = fs.readFileSync('file.txt', 'utf-8');
// console.log(data);

//updating  a file
// fs.appendFileSync('file.txt', 'Updated text...')

// deleting a file
// fs.unlinkSync('file.txt');

//Recreating the new file
fs.writeFileSync('file.txt', 'This is new file that is recreated');