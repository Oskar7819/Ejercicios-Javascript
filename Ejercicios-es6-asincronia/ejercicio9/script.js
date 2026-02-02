/* Ahora realizaremos una petición a la PokeAPI, queremos mostrar al entrar 
en la página la imagen de un Pokemon, la magia estará en que cada vez que 
recargues la página, será un nuevo Pokemon dentro de la primera generación
 de Pokemon, es decir, del 1 al 151.

Los Pokemon no solo tienen una imagen, si no que tendrán muchas, hay que hallar 
la manera de encontrar la que más os guste.

Para ello el HTML será muy sencillo, y la URL esta vez os la aportaremos 
directamente, aunque os aconsejamos echarle un ojo a la documentación ya que es muy completa.

Documentación: https://pokeapi.co/

URL: https://pokeapi.co/api/v2/pokemon/1

Tened en cuenta que esta URL se refiere al pokemon número 1, que es bulbasaur, debemos 
hallar la manera de con una url similar ir consiguiendo pokemons aleatorios dentro de unos límites.*/

// Generar un número aleatorio entre 1 y 151 (primera generación)
const randomPokemonId = Math.floor(Math.random() * 151) + 1;

// URL de la API con el ID aleatorio
const url = `https://pokeapi.co/api/v2/pokemon/${randomPokemonId}`;

// Seleccionar el elemento de imagen
const imageElement = document.querySelector('.random-image');

// Realizar la petición a la API
fetch(url)
    .then(response => response.json())
    .then(data => {
        // Mostrar la imagen del Pokémon
        // Puedes elegir entre diferentes sprites:
        
        // Opción 1: Sprite frontal oficial (artwork de alta calidad)
        imageElement.src = data.sprites.other['official-artwork'].front_default;
        
        // Opción 2: Sprite frontal clásico
         //imageElement.src = data.sprites.front_default;
        
        // Opción 3: Sprite animado (si existe)
        // imageElement.src = data.sprites.versions['generation-v']['black-white'].animated.front_default;
        
        // Añadir el nombre como alt text
        imageElement.alt = data.name;
        
        // Opcional: mostrar el nombre en consola
        console.log(`Pokémon #${data.id}: ${data.name}`);
    })
    .catch(error => {
        console.error('Error al cargar el Pokémon:', error);
    });