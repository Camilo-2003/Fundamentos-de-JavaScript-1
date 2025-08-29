//Estructura de datos
//Key / Value
//Propiedad = Valor

const persona = {
    nombre: "Camilo",
    edad: 21,
    direccion: {
        calle: "Av Oriental 187",
        ciudad: "Medellin",
    },
    saludar() {
        console.log("Hola mi nombre es: ", persona.nombre);
    }
};
console.log(persona);
persona.saludar();

persona.telefono = "1234-5633-454";
console.log(persona.telefono);

persona.despedir = () => {
    console.log("Adios");
};

persona.despedir();
delete persona.telefono;
delete persona.despedir;