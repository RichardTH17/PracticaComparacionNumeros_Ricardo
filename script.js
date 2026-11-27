const prompt = require("prompt-sync")({ sigint: true });

//Menú de bienvenida al usuario
console.log("Bienvenido al programa");
console.log("Ingresa 3 números por consola");

//Entradas por consola de los 3 números
const n1 = Number(prompt("Ingresa el número 1: "));
const n2 = Number(prompt("Ingresa el número 2: "));
const n3 = Number(prompt("Ingresa el número 3: "));

//Se añaden los 3 números a un arreglo
const numeros = [n1, n2, n3];

//Se ordenan los numeros de mayor a menor
const mayorAMenor = [...numeros].sort((a, b) => b - a);
//Se ordenan los numeros de menor a mayor
const menorAMayor = [...numeros].sort((a, b) => a - b);

//Se imprime el numero mayor de los 3 números ingresados
console.log("El número mayor es: " + Math.max(n1, n2, n3));
//Se imprimen los números de mayor a menor
console.log("Números de mayor a menor: " + mayorAMenor.join(", "));
//Se imprimen los números de menor a mayor
console.log("Números de menor a mayor: " + menorAMayor.join(", "));