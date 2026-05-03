// write a program to copy content of one file to another

const fs=require("fs")
const data=fs.readFileSync("./demo.txt","utf-8")
console.log(data)

// creating new file 

fs.writeFileSync("clone.txt",data)

