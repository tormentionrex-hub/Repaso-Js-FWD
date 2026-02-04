//Ejercicio 2

// Se guarda la edad del usuario en una variable
let edad;

// Se evalúa si la edad es menor a 18
if (edad < 18) {
    // Mostrar mensaje de menor de edad
}

// Si no es menor, se evalúa si tiene 65 años o más
else if (edad >= 65) {
    // Mostrar mensaje de adulto mayor
}

// Si no cumple ninguna condición anterior
else {
    // Mostrar mensaje de mayor de edad
}



//Ejercicio 3

// Se utiliza un ciclo for para repetir una acción varias veces
for (let i = 1; i <= 10; i++) {

    // Se muestra el valor actual del contador
}


//ejercicio 4

// Se guarda una palabra en una variable
let palabra;

// Se obtiene la cantidad de caracteres de la palabra
let longitud = palabra.length;

// Se muestra cuántos caracteres tiene la palabra

// Se evalúa si tiene menos de 5 caracteres
if (longitud < 5) {
    // Mensaje correspondiente
}

// Se evalúa si tiene exactamente 5 caracteres
else if (longitud == 5) {
    // Mensaje correspondiente
}

// Si tiene más de 5 caracteres
else {
    // Mensaje correspondiente
}



//Ejercicio 5

// Se guardan dos palabras en variables
let palabra1;
let palabra2;

// Se obtiene la longitud de cada palabra
let longitud1 = palabra1.length;
let longitud2 = palabra2.length;

// Se verifica si ambas palabras son exactamente iguales
if (palabra1 == palabra2) {
    // Mensaje de palabras iguales
}

// Se evalúa si tienen la misma cantidad de caracteres
else if (longitud1 == longitud2) {
    // Mensaje de misma longitud
}

// Se determina cuál palabra es más larga
else if (longitud1 > longitud2) {
    // palabra1 es más larga
}
else {
    // palabra2 es más larga
}


//ejercicio 6

// Se guarda la contraseña en una variable
let contraseña;

// Se obtiene la longitud de la contraseña
let longitudsegunda = contraseña.length;

// Se evalúa si la contraseña es muy corta
if (longitud < 8) {
    // "Contraseña muy corta"
}

// Se evalúa si tiene entre 8 y 12 caracteres
else if (longitud >= 8 && longitud <= 12) {
    // "Contraseña aceptable"
}

// Si tiene más de 12 caracteres
else {
    // "Contraseña segura"
}


//ejercicio 8

// Se crea una función que recibe un texto
function validar_texto(texto) {

    // Se verifica si el texto está vacío
    if (texto == "") {
        // Devolver mensaje de texto vacío
    }

    // Se obtiene la longitud del texto
    let longitud = texto.length;

    // Se evalúa si tiene menos de 5 caracteres
    if (longitud < 5) {
        // Devolver mensaje correspondiente
    }

    // Se evalúa si tiene entre 5 y 10 caracteres
    else if (longitud >= 5 && longitud <= 10) {
        // Devolver mensaje correspondiente
    }

    // Si tiene más de 10 caracteres
    else {
        // Devolver mensaje correspondiente
    }
}

