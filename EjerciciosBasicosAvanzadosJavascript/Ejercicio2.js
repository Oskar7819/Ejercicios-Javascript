
//1. Luke Skywalker cumple años:
// Modifica el siguiente código JavaScript para actualizar la edad de Luke Skywalker a 25 años

const jedi = {nombre: "Luke Skywalker", edad: 19};

jedi.edad = 25;


console.log ("La edad de " + jedi.nombre + " es " + jedi.edad + " años. \n");


// Hay que tener en cuenta que  es importante usar el simbolo dolar con las comillas invertidas, 
// la tecla esta junto a la tecla P, es como debe ponerse. Asi ahorramos poner tantas comillas, 
// Antonio recomienda este metodo

// console.log(`La edad de ${jedi.nombre} es  ${jedi.edad} años. \n`);


// 2. Presentación al estilo Leia Organa:
/*Crea tres variables con la siguiente información:
nombre: "Leia"
apellido: "Organa"
edad: 20

 Muestra un mensaje por consola que siga la siguiente estructura:
"Soy Leia Organa, tengo 20 años y soy una princesa de Alderaan."

*/

const name = "Leia";
const surname = "Organa";
const age = 20;

console.log ("Soy " + name  + " " + surname + ", tengo " + age + " años y soy una princesa de Alderaan. \n");


// Otra forma, con comillas simples invertidas y simbolo dolar 

// console.log(`Soy ${name} ${surname}, tengo ${age} años y soy una princesa de Alderaan. \n `); 


/*  3. Calculando el coste total de sables de luz:

Obtén el precio total de dos sables de luz: "Shoto de Yoda" y "sable de Darth Vader".
Imprime el resultado por consola utilizando console.log. */


const sable1 = {nombre: "Shoto de Yoda", precio: 1500};
const sable2 = {nombre: "Sable de Darth Vader", precio: 2000}; 

console.log ("El precio total de los sables de luz es: " + (sable1.precio + sable2.precio) + "\n");

/* Otra forma de obtener la suma de los sables
const total = sable1.precio + sable2.precio;
console.log("El precio total de los sables de luz es: " + total + "\n");

const precioSable1 = sable1.precio;
const precioSable2 = sable2.precio;
const totalSables= precioSable1 + precioSable2;
console.log("El precio total de los sables de luz es: " + totalSables + "\n");*/


//4. Actualizando el precio final de las naves:

/* Modifica el valor de la variable global precioBaseGlobal a 25.000 créditos.
Actualiza el precio final (precioFinal) de dos naves ("Ala-X" y "Halcón Milenario") sumando el valor de precioBaseGlobal a su precio base (precioBase). */

let precioBaseGlobal = 10000;

// Cambia el precio base en esta linea modificando la variable

precioBaseGlobal = 25000;

const nave1 = {nombre: "Ala-X", precioBase: 50000, precioFinal: 60000};
const nave2 = {nombre: "Halcón Milenario", precioBase: 70000, precioFinal: 80000};


nave1.precioFinal = nave1.precioBase + precioBaseGlobal;
nave2.precioFinal = nave2.precioBase + precioBaseGlobal;

console.log ("El precio final de la nave " +nave1.nombre + " es: " + nave1.precioFinal + " creditos. \n");
console.log ("El precio final de la nave " +nave2.nombre + " es: " + nave2.precioFinal + " creditos. \n");


// Seguimos con dos ejemplos para reforzar el recuerdo de usar esto, pero sin olvidar la primera forma aprendida
// console.log(`El precio final de la nave ${nave1.nombre} es: ${nave1.precioFinal} créditos. \n`);
// console.log(`El precio final de la nave ${nave2.nombre} es: ${nave2.precioFinal} créditos. \n`);









