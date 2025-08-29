//Metodos que modifican el array original(Mutabilidad)

//push 

const countries = ["Colombia", "Ecuador", "Peru"];
const newCountries = countries.push("Suiza", "Argentina");
console.log(countries);
console.log(newCountries);

//pop

const removeCountry = countries.pop();
console.log(countries);
console.log(removeCountry);