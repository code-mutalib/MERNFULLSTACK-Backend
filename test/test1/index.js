const { default: add } = require("./q15/add")
const { default: sub } = require("./q15/sub")
const { default: multi } = require("./q15/multi")
const { default: div } = require("./q15/div")

let addition = add(10,20)
let substract = sub(10,20)
let multiply = multi(10,20)
let division = div(10,20)

console.log(addition);
console.log(substract);
console.log(multiply);
console.log(division);