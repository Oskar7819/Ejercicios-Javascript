

/* Valores únicos: Crea una función que reciba por parámetro un array y compruebe si
 existen elementos duplicados, en caso que existan los elimina para retornar un array 
 sin los elementos duplicados.

Pista: puedes generar un nuevo array y devolverlo.

Puedes usar este array para probar tu función: */

const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(list) {
  
  const uniques=[]; // Inicializamos un nuevo array para almacenar los elementos únicos
  for (const item of list) {
    if (!uniques.includes(item)) {
        uniques.push(item); // Si el elemento no está en el array únicos, lo añadimos
     
    }
    
    
  }
  console.log(uniques); // Mostramos el array sin duplicados
}

removeDuplicates(duplicates); 