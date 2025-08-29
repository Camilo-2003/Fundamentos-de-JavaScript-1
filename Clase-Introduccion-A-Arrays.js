//new Array() or Array()

const fruits = Array("apple", "banana", "orange");
console.log(fruits);

const justOneNumber = Array(12);
console.log(justOneNumber);

const number = Array(1, 2, 3, 4, 5);
console.log(number);

//Array literal

const oneNumber = [1];
console.log(oneNumber);

const emptyArray = [];
console.log(emptyArray);

const sports = ["soccer", "basketball", "tennis"];
console.log(sports);

const recipeIngredients = [
    "Fluor",
    true,
    3,
    {
        ingredient: "Milk",
        quiantity: "1 cup"
    },
    false
];
console.log(recipeIngredients);

//Acceder a los elementos de un array
console.log(sports[1]);

const firstFruits = fruits[0];
console.log(firstFruits);

//Length
const numberOfFruits = fruits.length;
console.log(numberOfFruits);

//Mutability
fruits.push("kiwi");
console.log(fruits);

//Inmutability
const newFruits = fruits.concat(["grape", "pineapple"]);
console.log(fruits);
console.log(newFruits);

//Checking arrays with Array.isArray()
const isArray = Array.isArray(fruits);
console.log(isArray);

//Ejercicio: Suma de elementos de un array
const numbersArray = [1, 2, 3, 4, 5];
let sum = 0;

for (let i = 0; i < numbersArray.length; i++) {
    sum += numbersArray[i];
}

console.log(sum);