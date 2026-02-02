// 1.1 Basandote en el array siguiente, crea una lista ul > li
// dinámicamente en el html que imprima cada uno de los paises.
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const ulCountries = document.createElement('ul');
countries.forEach(country => {
  const li = document.createElement('li');
  li.textContent = country;
  ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);


// 1.2 Elimina el elemento que tenga la clase .fn-remove-me.
const remove = document.querySelector('.fn-remove-me');
if (remove) {
  remove.remove();
}


// 1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos
// en el div de html con el atributo data-function="printHere".
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

const printHereDiv = document.querySelector('div[data-function="printHere"]');
const ulCars = document.createElement('ul');

cars.forEach(car => {
  const li = document.createElement('li');
  li.textContent = car;
  ulCars.appendChild(li);
});

printHereDiv.appendChild(ulCars);


// 1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento
// h4 para el titulo y otro elemento img para la imagen.
const pictures = [
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
  {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

const container = document.createElement('div');
pictures.forEach(item => {
  const div = document.createElement('div');
  const h4 = document.createElement('h4');
  const img = document.createElement('img');

  h4.textContent = item.title;
  img.src = item.imgUrl;

  div.appendChild(h4);
  div.appendChild(img);
  container.appendChild(div);
});
document.body.appendChild(container);


// 1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último
// elemento de la serie de divs.
const btnRemoveLast = document.createElement('button');
btnRemoveLast.textContent = 'Eliminar último div';
btnRemoveLast.addEventListener('click', () => {
  const lastDiv = container.lastElementChild;
  if (lastDiv) lastDiv.remove();
});
document.body.appendChild(btnRemoveLast);


// 1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los
// divs que elimine ese mismo elemento del html.
const allDivs = container.querySelectorAll('div');
allDivs.forEach(div => {
  const btn = document.createElement('button');
  btn.textContent = 'Eliminar este div';
  btn.addEventListener('click', () => {
    div.remove();
  });
  div.appendChild(btn);
});

