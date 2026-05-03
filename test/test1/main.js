let add = require("./q8/add")
let sub = require("./q8/sub")
let multi = require("./q8/multi")
let div = require("./q8/div")
let info = require("./q8/info")
let q10 = require("./q10")
let q11 = require("./q11")

/* Add  */

console.log(add.a);
console.log(add.b);
console.log(add.c);
add.add()
add.greet()
console.log(add.obj1);
console.log(add.obj2);
console.log(add.obj3);
console.log(add.obj4);

/*Sub */
console.log(sub.a);
console.log(sub.b);
console.log(sub.c);
sub.sub()
sub.display()
console.log(sub.obj1);
console.log(sub.obj2);
console.log(sub.obj3);
console.log(sub.obj4);

/* Multiply */
console.log(multi.a);
console.log(multi.b);
console.log(multi.c);
multi.multi()
multi.greeet()
console.log(multi.obj1);
console.log(multi.obj2);
console.log(multi.obj3);
console.log(multi.obj4);

/*Division */
console.log(div.a);
console.log(div.b);
console.log(div.c);
div.div()
div.show()
console.log(div.obj1);
console.log(div.obj2);
console.log(div.obj3);
console.log(div.obj4);

/*Inoformation */
console.log(info.a);
console.log(info.b);
console.log(info.c);
info.info()
info.call()
console.log(info.obj1);
console.log(info.obj2);
console.log(info.obj3);
console.log(info.obj4);

console.log(q10);

console.log(q11);
q11.getPrice()
q11.getModel()