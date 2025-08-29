const usersDatabase = [
    {
        username: "Juan",
        password: "1243",
    },
    {
        username: "Camilo",
        password: "1234",
    },
    {
        username: "Pedro",
        password: "4321",
    },
];

const usersTimeline = [
    {
        username: "Juan",
        timeline: "Bebeloper es lo mejor!",
    },
    {
        username: "Camilo",
        timeline: "A mi me gusta más el café que el té",
    },
    {
        username: "Pedro",
        timeline: "Yo hoy no quiero trabajar",
    },
];

const username = prompt("Ingrese su usuario");
const password = prompt("Ingrese su password");

function usuarioExistente(username, password) {
    for (let i = 0; i < usersDatabase.length; i++) {
        if (usersDatabase[i].username === username && usersDatabase[i].password === password) {
            return true;
        }
    }
    return false;
}

function signIn(username, password) {
    if(usuarioExistente(username, password)) {
        alert(`Bienvenido a tu cuenta ${username}`);
        console.log(usersTimeline);
    } else {
        alert("El usuario o la contraseña son incorrectos");
    }
}

signIn(username, password);