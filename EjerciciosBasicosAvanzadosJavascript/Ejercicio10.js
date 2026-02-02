/*Calcular un promedio es una tarea extremadamente común, así que prueba a implementar
 esa funcionalidad en la siguiente función.

Puedes usar este array para probarla: */

const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(numberList) {
  
  let number = 0;
  for (let i = 0; i < numberList.length; i++) {
    number += numberList[i]; // Suma cada número al total
  }
  return number / numberList.length; // Devuelve el promedio total
}

// Llama a la función y muestra el resultado
console.log("El promedio de los números es: " + average(numbers)); 