// 1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el
//evento click que ejecute un console log con la información del evento del click
const button = document.querySelector("#btnToClick");

button.addEventListener("click", (event) => {
    // Muestra toda la información del evento click
    console.log(event);
});

// 1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input
const focusInput = document.querySelector(".focus");

focusInput.addEventListener("focus", (event) => {
    // Muestra el valor actual del input cuando recibe el foco
    console.log(event.target.value);
});

//  1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.
const valueInput = document.querySelector(".value");

valueInput.addEventListener("input", (event) => {
    // Muestra el valor del input cada vez que cambia
    console.log(event.target.value);
});