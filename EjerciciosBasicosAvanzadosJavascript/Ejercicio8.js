

/*Buscar la palabra más larga: Completa la función que tomando un array de strings
 como argumento devuelva el más largo, en caso de que dos strings tenga la misma longitud 
 deberá devolver el primero.

Puedes usar este array para probar tu función: */

const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];


function findLongestWord(stringList) {
  // Completar código 
  let longestWord = ""; 
  // Inicializamos la variable para almacenar la palabra más larga
  // cualquier palabra será más larga, puesto que "" esta vacia, no tiene contenido, longitud

  for (const avenger of stringList) {
    if(avenger.length > longestWord.length) {
        longestWord = avenger;
    }

  }
  
  console.log("La palabra más larga es: " + longestWord);

}

findLongestWord(avengers); 

