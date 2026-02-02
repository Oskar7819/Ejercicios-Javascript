/* Usa un bucle y dos condiciones para imprimir por consola el nombre de los 
usuarios que sean menor de edad precedidos del texto "Usuarios menores de edad:" 
y otro que imprima a los usuarios mayores de edad, precedido del texto "Usuarios mayores de edad:". */

const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];
//Definimos arrays vacios en la funcion
function ageUsers(userList) {
  const minors = [];
  const adults = [];
  // Usamos forEach
  userList.forEach(user => {
    if (user.years < 18) {
      minors.push(user.name);
    } else {
      adults.push(user.name);
    }
  });
  // Mostramos resultados
  console.log("Usuarios menores de edad:", minors.join(", "));
  console.log("Usuarios mayores de edad:", adults.join(", "));

 

}
// Llamamos a la funcion
ageUsers(users); 
