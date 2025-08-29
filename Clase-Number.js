//Tipo Entero y Decimal
const entero = 42;
const decimal = 3.14;

console.log(typeof entero, typeof decimal);

//Notación científica 
const cientifico = 5e3;

//Infinitos y NaN
const infinito = Infinity;
const noEsUnNumero = NaN;

//Operaciones Aritméticas

//Suma, Resta, Multiplicación y División
const suma = 1 + 2;
const resta = 2 - 1;
const multiplicacion = 2 * 3;
const division = 10 / 2;

//Módulo y Exponenciación
const modulo = 10 % 3;
const exponenciacion = 2 ** 3;

//Precisión
const resultado = 0.1 + 0.2;
console.log(resultado);
console.log(resultado.toFixed(1));
console.log(resultado === 0.3); //False

//Operaciones Avanzadas 
const raizCuadrada = Math.sqrt(16);
const valorAbsoluto = Math.abs(-7);
const aleatorio = Math.random();

console.log(raizCuadrada);
console.log(valorAbsoluto);
console.log(aleatorio);