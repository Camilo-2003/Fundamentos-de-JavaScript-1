let producto = "Papayas";

switch(producto) {
    case "Naranjas":
        console.log("Las Naranjas cuestan $20.50 el kilo");
        break;
    case "Manzanas":
        console.log("Las Manzanas cuestan $10.50 el kilo");
        break;
    case "Platanos":
        console.log("Los Platanos cuestan $15.50 el kilo");
        break;
    case "Mangos":
    case "Papayas":
        console.log("Los Mangos y las Papayas cuestan $23.50 el kilo");
        break;
    default:
        console.log("Lo siento, no tenemos " + producto);
        break;
}

console.log("¿Hay algo más que desees?");