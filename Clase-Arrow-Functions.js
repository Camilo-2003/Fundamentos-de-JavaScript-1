const greeting = function (name) {
    return `Hola, ${name}`;
}
console.log(greeting("Camilo"));

//Arrow function - explicit return
const newGreeting = (name) => {
    return `Hi, ${name}`;
}

//Arrow function - implicit return

const newGreetingImplicit = name => `Hi, ${name}`;
const newGreetingImplicitWithTwoParameters = (name, lastName) => `Hi, I'm ${name} ${lastName}`;

//Lexical Binding

const finctionalCharacter = {
    name: "Goku",
    messageWithTraditionalFunction: function (message) {
        console.log(`${this.name} says: ${message}`);
    },
    messageWithArrowFunction: (message) => {
        console.log(`${this.name} says: ${message}`);
    }
}

finctionalCharacter.messageWithTraditionalFunction("With great power comes great responsibility.");
finctionalCharacter.messageWithArrowFunction("Beware of the one who has great power.");