/* Usa un bucle for para recorrer todos los destinos del array y elimina los elementos 
que tengan el id 11 y el id 40.

Imprime en un console log el array resultante.

Puedes usar este array:
 */
const placesToTravel = [
  { id: 5, name: "Japan" },
  { id: 11, name: "Venecia" },
  { id: 23, name: "Murcia" },
  { id: 40, name: "Santander" },
  { id: 44, name: "Filipinas" },
  { id: 59, name: "Madagascar" },
];
function removeDestinations(destinations) {
  for (let i = destinations.length - 1; i >= 0; i--) {
    if (destinations[i].id === 11 || destinations[i].id === 40) {
      destinations.splice(i, 1); // Elimina el elemento con id 11 o 40
    }
  }
  return destinations; // Devuelve el array resultante
}
console.log(removeDestinations(placesToTravel)); 
