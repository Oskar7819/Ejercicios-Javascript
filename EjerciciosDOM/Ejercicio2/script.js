// 2.1 Inserta dinámicamente en un html un div vacío
const div1 = document.createElement('div');
document.body.appendChild(div1);

// 2.2 Inserta dinámicamente en un html un div que contenga una p
const div2 = document.createElement('div');
const p1 = document.createElement('p');
p1.textContent = 'Soy un párrafo dentro de un div';
div2.appendChild(p1);
document.body.appendChild(div2);

// 2.3 Inserta dinámicamente en un html un div que contenga 6 p usando loop
const div3 = document.createElement('div');
for (let i = 1; i <= 6; i++) {
  const p = document.createElement('p');
  p.textContent = `Párrafo ${i}`;
  div3.appendChild(p);
}
document.body.appendChild(div3);

// 2.4 Inserta dinámicamente una p con el texto 'Soy dinámico!'
const p2 = document.createElement('p');
p2.textContent = 'Soy dinámico!';
document.body.appendChild(p2);

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'
const h2 = document.querySelector('.fn-insert-here');
h2.textContent = 'Wubba Lubba dub dub';

// 2.6 Crea una lista ul > li con los textos del array
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const ul = document.createElement('ul');
apps.forEach(app => {
  const li = document.createElement('li');
  li.textContent = app;
  ul.appendChild(li);
});
document.body.appendChild(ul);

// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const toRemove = document.querySelectorAll('.fn-remove-me');
toRemove.forEach(el => el.remove());

// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos primeros div
const divs = document.querySelectorAll('div');
if (divs.length >= 2) {
  const p3 = document.createElement('p');
  p3.textContent = 'Voy en medio!';
  divs[0].insertAdjacentElement('afterend', p3);
}

// 2.9 Inserta una p con el texto 'Voy dentro!' dentro de todos los div con la clase .fn-insert-here
const insertDivs = document.querySelectorAll('div.fn-insert-here');
insertDivs.forEach(div => {
  const p = document.createElement('p');
  p.textContent = 'Voy dentro!';
  div.appendChild(p);
});
