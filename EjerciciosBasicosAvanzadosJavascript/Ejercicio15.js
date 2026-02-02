/* Includes: Haz un bucle y muestra por consola todos aquellos valores del array que 
incluyan la palabra "Camiseta".

Usa la función .includes de javascript. */

const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

// Recorremos el array
function findTshirts(productList) {
  productList.forEach(product => {
    // Comprobamos si el nombre del producto contiene la palabra "Camiseta"
    if (product.includes("Camiseta")) {
       // Si la contiene, la mostramos por consola
      console.log(product);
    }
  });
}

// llamamos a la funcion mostrando los productos que sean camisetas
findTshirts(products); 


