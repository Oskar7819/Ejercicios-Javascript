

/* Calcular promedio mezclado: Crea una función que reciba por parámetro un array y 
cuando es un valor number lo sume y de lo contrario cuente la longitud del string y lo sume.

Es un poco locura, pero podremos ejercitar nuestra lógica con este ejercicio.

Puedes usar este array para probar tu función: */ 

const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
  // Completar
  let counter = 0; // Inicializamos la variable para almacenar la suma total
  // Recorremos el array para sumar números y longitudes de strings

  for (const item of list) {
    if (typeof item === "string") {
        // Si el elemento es un string, sumamos su longitud al contador
      
      counter += item.length; 
      
    } else {
        
      
      counter += item; // Sumamos el número directamente
    }
  }
   // Calculamos el promedio dividiendo la suma total por la longitud del array
  const average = counter / list.length;
  console.log("El promedio de los elementos mezclados es: " + average); // Mostramos el resultado
}

averageWord(mixedElements); 


