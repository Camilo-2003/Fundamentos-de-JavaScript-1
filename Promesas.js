/*Estados de una promesa
Promise()
pending
fulfilled
rejected

callbacks:
resolve
reject

then()
catch()
*/
const promise = new Promise((resolve,reject) => {
    setTimeout(() => {
        let operationSuccessful = true;
        if (operationSuccessful) {
            resolve("Operacion exitosa");
        } else {
            reject("Operacion fallida");
        }
    }, 2000);
}) 

promise
    .then((sucessMessage) => {
        console.log(sucessMessage);
})
.catch((errorMessage) => {
    console.log(errorMessage);
})