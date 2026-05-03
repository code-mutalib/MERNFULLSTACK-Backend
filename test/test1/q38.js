const fs=require("fs")
const d1=fs.readFileSync("1.txt","utf-8")
console.log(d1)

const d2=fs.readFileSync("2.txt","utf-8")
console.log(d2)

const d3=fs.readFileSync("3.txt","utf-8")
console.log(d3)

const d4=fs.readFileSync("4.txt","utf-8")
console.log(d4)

const d5=fs.readFileSync("5.txt","utf-8")
console.log(d5)

const finalData=d1.concat(d2).concat(d3).concat(d4).concat(d5)
console.log(finalData)