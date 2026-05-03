let fs = require("fs/promises");
//write a program to perform CURD operations on file using promise)

// const data = fs.writeFile("file.txt", "Hello")
// data.then(() => {
//      console.log(`success`);
// })
// data.catch((err) => {
//      console.log(err);
// })

const readData = fs.readFile("file.txt", "utf-8")
readData.then((data) => {
     console.log(data);
})
readData.catch((err) => {
     console.log(err);
})

const appendData = fs.appendFile("file.txt", " World")
appendData.then(() => {
     console.log(`success`);
})   
appendData.catch((err) => {
     console.log(err);
})

const deleteData = fs.unlink("file.txt")
deleteData.then(() => {
     console.log(`file deleted successfully`);
})
deleteData.catch((err) => {
     console.log(err);
})   