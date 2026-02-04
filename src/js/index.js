// primer practica Crea dos variables

// let nombre = "Juan"

// let edad = 19

// console.log("Hola, me llamo", nombre, "y tengo", edad, "años" );


//     ejercicio 1

//     let numero = 0             //esta variable debe cambiar para cada resultado

//     if (numero > 0) {
        
//         console.log("El numero es positivo");   //si el number es mayor a la variable mandara el mensje de logP
    
        
//     }  else if(numero < 0){

//         console.log("El numero es negativo");   // Si el número es menor que number, mandara el mensaje de logN
        

// }
 
// else if(numero == 0){
//     console.log("El numero es cero");  //si el numero es igual a 0, envia el consolog
    
// }


// ejercicio 2 - condicional con logica

// let edadp2 = 18  // cambiar valor quemado, para que sea menor de un numero de 17 para abajo y si es mayor de 65 hacia arriba

// if (edadp2 < 18) {  // si la variable es menor que 18 el usuario sera menor

//     console.log("El usuario es menor de edad");
    
    
// } 

// else if (edadp2 >= 65) {

//     console.log("El usuario es un adulto mayor"); //si la variable es mayor a 65 o igual sera un adulto mayor
    
  
// }

// else{

//     console.log("El usuario es mayor de edad");
    

// }


// ejercicio 3 - ciclo for

// for (let index = 0; index <= 20;  index++) {  //index es igual a 0 entonces le indicamos que 0 debe ser mayor o igual que 20 y que a 0 se le sumara 1 mas con el idex++ y empezara a realizar el ciclo hasta llegar a 20
    
//     console.log(index);
    
   
    
// }



// ejercicio 4

// let palabra = "Forward"  //indicar una variable y darle un string

// let longitud = palabra.length  // crear una nueva variable y usar el comando length en la primera variable creada

// console.log(palabra.length);  //mostrar en consola


//ejercicio 5

// let nombreC = "James Earl Cash"

// let nombreD = "Daniel Lamb"

// let tamañoUno = nombreC.length

// let tamañoDos = nombreD.length

// if (nombreC == nombreD) {

//     console.log("son iguales");
    
    
// }

// else if (tamañoUno == tamañoDos) {

//     console.log("las palabras tienen el mismo tamaño");
    
    
// }

// else if (tamañoUno > tamañoDos) {

//     console.log("James Earl Cash es mas extenso que Daniel Lamb");
    
    
// }

// else{

//     console.log("Daniel Lamb es mas extenso");
    
// }

//ejercicio 6

let contraseña = "undertale"

let longitud = contraseña.length;

if (longitud < 8) {

    console.log("contraseña muy corta");
    
    
}

else if (longitud >= 8 && longitud <= 10 ) {
    
    console.log("Su contraseña se a creado correctamente");
    
}

else{

    console.log("Contraseña muy larga");
    
}



