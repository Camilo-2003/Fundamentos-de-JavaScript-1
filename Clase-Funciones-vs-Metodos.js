//Capacidades que tienen las funciones al igual que otros objetos

//Pasar Funciones como argumentos -- Callback
function a () {}
function b (a) {}

b(a)

//Retornar Funciones
function a () {
    function b () {}
    return b
}

//Asignar funciones a variables -- Expresión de función
const a = function() {};

//Tener propiedades y métodos
function a () {}
const obj = {};
a.call(obj);

//Anidar funciones
function a () {
    function b () {
        function c () {

        }
        c()
    }
    b()
}
a()

const rocket = {
    name: "Falcon 9",
    launchMessage: function launchMessage () {
        console.log("Lanzando");
    }
}

rocket.launchMessage();