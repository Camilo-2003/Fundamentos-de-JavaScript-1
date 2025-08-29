// const persona = {
//     nombre : "Camilo",
//     apellido: "Muñoz"
// };

function Persona(nombre, apellido, edad) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
}

const persona1 = new Persona("Camilo", "Muñoz", 21);
console.log(persona1);

const persona2 = new Persona("Pedro", "Perez", 22);
console.log(persona2);

Persona.prototype.telefono = "1234-5633-454";

persona1.nacionalidad = "Colombiano";

Persona.prototype.saludar = function () {
    console.log(`Hola, me llamo: ${this.nombre} ${this.apellido}`);
}
persona1.saludar();
persona2.saludar();
