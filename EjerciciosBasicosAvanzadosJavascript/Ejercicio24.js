/* Utiliza un bucle para filtrar personajes de Star Wars por la especie "Human" 
y guárdalos en un nuevo array llamado humanCharacters.

Imprime este nuevo array por consola. */

const characters = [
  { name: 'Luke Skywalker', species: 'Human' },
  { name: 'Darth Vader', species: 'Human' },
  { name: 'Chewbacca', species: 'Wookiee' },
  { name: 'Leia Organa', species: 'Human' },
  { name: 'R2-D2', species: 'Droid' },
  { name: 'C-3PO', species: 'Droid' },
  { name: 'Obi-Wan Kenobi', species: 'Human' },
  { name: 'Yoda', species: 'Unknown' },
  { name: 'Han Solo', species: 'Human' }
];
// Creamos una variable const vacio que rellenamos mas tarde
const humanCharacters = [];
for (const character of characters) {
  if (character.species === 'Human') {
    humanCharacters.push(character);
  }
}
// Mostramos resultado por consola
console.log("Personajes humanos de Star Wars:");
humanCharacters.forEach(character => {
  console.log(`- ${character.name}`);
}); 


