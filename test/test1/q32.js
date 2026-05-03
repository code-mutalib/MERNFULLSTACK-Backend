let fs= require("fs");

fs.writeFileSync("file.txt", "HEllo")

fs.appendFileSync("file.txt", " World")

let data= fs.readFileSync("file.txt", "utf-8")
console.log(data);
fs.unlinkSync("file.txt");