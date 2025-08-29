const originalArray = [1, 2, 3, 4, 5];
const copyOfArray = [...originalArray];

console.log(originalArray);
console.log(copyOfArray);

//Combinacion de arrays
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const combinedArray = [...array1, ...array2];

console.log(array1);
console.log(array2);
console.log(combinedArray);

//Creando arrays con elementos adicionales 
const base = [1, 2, 3];
const arrayWithAdditionalElements = [...base, 4, 5, 6];

console.log(base);
console.log(arrayWithAdditionalElements);

function sum (a, b, c) {
    return a + b + c;
}

const numbers = [1, 2, 3];
const result =sum(...numbers);

console.log(result);