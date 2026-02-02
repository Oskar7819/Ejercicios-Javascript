/* Accederemos a los datos de una API pública de Game Of Thrones, 
queremos un select con todos los nombres de los personajes para 
que cuando un usuario seleccione un nombre salga su imagen en el
 medio de la página. 
 
Para obtener los datos con los que jugar necesitaremos estudiar la
documentación de la API y buscar la url necesaria para los datos 
que queramos, para este paso os pedimos que de verdad os esforcéis
buscándola en la documentación, queremos la url que me traiga los
datos de todos los personajes de GOT, sin embargo, en la slide 
siguiente tendréis la url directa de esos datos.

URL de la documentación (para que indaguéis): https://thronesapi.com/

Esta sería la URL final (la que deberéis utilizar para vuestra petición):

https://thronesapi.com/api/v2/Characters */
// URL de la API de Game of Thrones
const API_URL = 'https://thronesapi.com/api/v2/Characters';

// Elementos del DOM
const characterSelect = document.getElementById('character-list');
const characterImage = document.querySelector('.character-image');

// Array para almacenar los personajes
let characters = [];

// Función para obtener los personajes de la API
async function fetchCharacters() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Error al obtener los datos de la API');
        }
        
        characters = await response.json();
        populateSelect();
        
    } catch (error) {
        console.error('Error:', error);
        characterSelect.innerHTML = '<option>Error al cargar personajes</option>';
    }
}

// Función para poblar el select con los nombres de los personajes
function populateSelect() {
    // Opción por defecto
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Selecciona un personaje';
    characterSelect.appendChild(defaultOption);
    
    // Añadir cada personaje como opción
    characters.forEach(character => {
        const option = document.createElement('option');
        option.value = character.id;
        option.textContent = `${character.fullName}`;
        characterSelect.appendChild(option);
    });
}

// Función para mostrar la imagen del personaje seleccionado
function displayCharacter(characterId) {
    if (!characterId) {
        characterImage.src = '';
        characterImage.alt = '';
        return;
    }
    
    const character = characters.find(char => char.id === parseInt(characterId));
    
    if (character) {
        characterImage.src = character.imageUrl;
        characterImage.alt = character.fullName;
        characterImage.style.maxWidth = '400px';
        characterImage.style.display = 'block';
        characterImage.style.margin = '20px auto';
        characterImage.style.borderRadius = '8px';
        characterImage.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
}

// Event listener para el cambio en el select
characterSelect.addEventListener('change', (event) => {
    displayCharacter(event.target.value);
});

// Inicializar la aplicación
fetchCharacters();