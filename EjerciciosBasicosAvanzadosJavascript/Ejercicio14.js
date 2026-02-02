/* Contador de repeticiones: Crea una función que nos devuelva el número de veces que se repite 
cada una de las palabras que lo conforma.

Por ejemplo, que devuelva: code:4, repeat: 1, eat: 1,...

Podéis conformar el formato que queráis para la devolución del resultado siempre y cuando sea claro.

Puedes usar este array para probar tu función: */

const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];
function repeatCounter(list) {
  
    // Objeto  donde se guarda las palabras y su número de repeticiones
    const wordCount = {};
    list.forEach(word => {
        // Si la palabra ya existe se aumenta su contador en uno
        if (wordCount[word]) {
            wordCount[word]++;
        } else {
             // Si no existe la creamos 
            wordCount[word] = 1;
        }
    });
    return wordCount;
}
// Llama a la función y muestra el resultado
console.log(" las palabras que se repiten son: ", repeatCounter(words)); 

