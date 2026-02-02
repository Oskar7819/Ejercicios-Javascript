// Completa esta función para que, al recibir dos números por argumento, 
// te devuelva por consola el más alto de los dos.

function greaterNumber(numberOne , numberTwo) { 
    if (numberOne > numberTwo) {
        console.log("El número mayor es: " + numberOne);
    } else {
        console.log("El número mayor es: " + numberTwo);
    
        
    }

}

// El ejercicio pide completar la funcion, entiendo que no hay que llamarla, 
// pero para probarla y quedarme claro el ejercicio  pongo dos numeros.
let numberOne = 2025;
let numberTwo = 2012;
greaterNumber(numberOne, numberTwo);