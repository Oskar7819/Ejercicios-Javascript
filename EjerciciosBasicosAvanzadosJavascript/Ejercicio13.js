

/* Buscador de nombres: Crea una función que reciba por parámetro un array y el valor 
que desea comprobar que existe dentro de dicho array. Esta función comprueba si existe 
el elemento, y en caso de que exista nos devuelve un true y la posición de dicho elemento 
y por la contra un false.

Puedes usar este array para probar tu función: */

const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];


   function nameFinder(nameList, nameToFind) {
    const index = nameList.indexOf(nameToFind); // Busca la posición del nombre
  
    if (index !== -1) {
      // Si existe en el array
      return {
        found: true,
        position: index
      };
    } else {
      // Si no existe
      return {
        found: false
      };
    }
  }

console.log(nameFinder(names, 'Logan')); // Llama a la función y muestra el resultado
console.log(nameFinder(names, 'John')); // Prueba con un nombre que no existe 
