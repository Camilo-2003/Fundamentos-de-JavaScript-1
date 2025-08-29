// map()
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(num => num * num);

console.log(numbers);
console.log(squaredNumbers);

// forEach()
const colors = ["red", "green", "blue", "yellow"];
const iteratedColors = colors.forEach(color => console.log(color));

console.log(colors);
console.log(iteratedColors);

//Ejercicio: Convertir Fahrenheit a Celcius 
const temperatureInFahrenheit = [32, 68, 95, 104, 212];
const temperatureInCelcius = temperatureInFahrenheit.map(fahrenheit => (5/9) * (fahrenheit - 32));

console.log("Temperatura en Fahrenheit: ", temperatureInFahrenheit);
console.log("Temperatura en Celcius: ", temperatureInCelcius);

//Ejercicio: Suma de elementos de un array

const newNumbers = [1, 2, 3, 4 ,5];
let suma = 0;

newNumbers.forEach(number => {
    suma += number;
})
console.log("Números: ", newNumbers);
console.log("Suma: ", suma);