const a = 5;
const b = 10;
const c = 15;

function info() {
     console.log(`This is info module`);
}

function call() {
     console.log(`Function is called`);
}

const obj1 ={
     product : "SAMSUNG",
     model : "S10+",
     price : 23000
}
const obj2 ={
     product : "REDMI",
     model : "Note 10",
     price : 23000
}
const obj3 ={
     product : "APPLE",
     model : "iphone17 pro",
     price : 120000
}
const obj4 ={
     product : "NOTHING",
     model : "2a",
     price : 20000
}

export{a, b, c, info, call, obj1, obj2, obj3,obj4}