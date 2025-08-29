//Funciones puras

//Side Effects
//Modificar variables globales
//Modificar parámetros
//Solicitudes HTTP
//Imprimir mensajes en pantalla o consola
//Manipulación del DOM
//Obtener la hora actual

function suma(a, b) {
    return a + b;
}

//Funciones impuras
function suma(a, b) {
    console.log("A: ", a);
    return a + b;
}
let total = 0;

function sumWithSideEffect (a) {
    total += a;
    return total;
}

//Función pura
function square (x) {
    return x * x;
}

function addTen (y) {
    return y + 10;
}

const number = 5;
const finalResult = addTen(square(number));
console.log(finalResult);