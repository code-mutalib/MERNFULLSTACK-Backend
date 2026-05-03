let redmi={
     model: "note 10",
     price: 15000,
     battery: "5000mH"
}


/*Samsung */
let samsung={
     model: "S10+",
     price: 20000,
     battery: "5000mAH"
}


/*Nokai */
let nokai={
     model: "Nokia 350",
     price: 1500,
     battery: "2000mH"
}

/*Motorola */

let motorola={
     model: "Motorola 5",
     price: 12000,
     battery: "4000mH"
}
function getPrice() {
     console.log(redmi.price);
     console.log(samsung.price);
     console.log(nokai.price);
     console.log(motorola.price);
}
function getModel() {
     console.log(redmi.model);
     console.log(samsung.model);
     console.log(nokai.model);
     console.log(motorola.model);
}

export {redmi, samsung, nokai, motorola, getModel, getPrice}