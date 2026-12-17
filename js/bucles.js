/*
let numero = 1;
while(numero <= 5){
    console.log(numero);
    numero ++;
}

    

let nota = Number(prompt("Introduce una nota entre 0 y 10"));

while (isNaN(nota) || nota < 0 || nota > 10){
    alert("La nota introducida no es válida");
    nota = Number(prompt("Introduce nuevamente la nota"));

}
alert(`La nota introducida es ${nota}`);


console.log("======descendente======");
let numero = Number(prompt("Introduce un número entero positivo"));
 while (numero >= 0){
    console.log(numero);
    numero --;
 }
 console.log("DESPEGUE!!!");


console.log("======NÚMEROS PARES======");

let numero = 2;

while (numero <= 50){
    console.log(numero);
    numero +=2;
}


console.log("======TABLA DE MULTIPLICAR======");
let numero = Number(prompt("Introduce un número"));
let contador = 0; 
 while (contador <= 10){
    console.log(`${numero} X ${contador} = ${contador*numero}`);
    contador++;
    }

console.log("======SUMAMOS NÚMEROS======");
let numero = Number(prompt("Introduce un número entero positivo"));
let contador = 1;
let  acumulador =  0;
while (contador <= numero){
    acumulador+=contador;
    contador++;
}
console.log(`
    Numero introducido: ${numero}
    Suma total: ${acumulador}
    `);
    
console.log("======CONTROL DE CONTRASEÑA======");
const CONTRA = "123456";
let contras = prompt("Introduce lana);

while (contras != CONTRA && contras != "FIN") {

    alert("Contraseña incorrecta, vuelva a intentar");
    contras = prompt("Introduce la contras de nuevo o escriba FIN");

}
if (contras == "FIN") {
    alert("Ha cancelado el acceso");
} else {
   alert("Acceso autorizado");
}


console.log("======OTRA FORMA-CONTROL DE CONTRASEÑA======");
const CONTRA = "123456";
let contras = prompt("Introduce lana);
let contador = 2;
while (contras !== CONTRA && contador > 0) {

    alert(`Contraseña incorrecta, vuelva a intentar, quedan ${contador} intentos.`);
    contras = prompt("Introduce lanade nuevo.");
    contador--;
}
if (contras == CONTRA) {
    alert("Acceso autorizado");
} else {
    alert("Agotaste los intentos");
}


console.log("======CALCULAMOS LA NOTA MEDIA======");
let nombre = prompt("Dime tu nombre");
let numeroNotas = Number(prompt("¿Cuantas calificaciones desea ingresar?"));
let nota;
let acumulador = 0;
let posicion = 1;

console.log(numeroNotas);
while (posicion <= numeroNotas) {
    nota = Number(prompt("Ingrese nota?"));
    console.log(`Nota ${posicion}: ${nota}`);
    acumulador += nota;
    posicion++;
}
let media = acumulador / numeroNotas;
console.log(`Nota media ${media.toFixed(2)}`);
//document.getElementById("nombrehtml").textContent=nombre;
document.getElementById("nombrehtml").innerHTML=`<strong>${nombre}</strong>`;
document.getElementById("nota").textContent="tengo "+numeroNotas+" notas";
document.getElementById("media").textContent=media.toFixed(2);

console.log("======CALCULAMOS LA NOTA MEDIA======");
let numero=10;
while(numero<=5){
    console.log(numero);
    numero++;
}
// no muestra ningun valor

let contrasena;

do {
    contrasena = prompt("Crea una contrasena de ocho caracteres");
    if (contrasena !== null && contrasena.length > 8){
        alert("Bienvenido");
    } 
    

}
while (contrasena !== null && contrasena.length < 8); 
if (contrasena === null){
    alert("No ha introducido ningún valor");
} 
    
console.log("======CARA O CRUZ======");
let Lanzo;
let contador=0;
do {
    Lanzo = Math.floor(Math.random() * 2);
    contador+=1;
    if (Lanzo === 0){
        console.log(`lanzamiento ${contador}: cara`);
    } else {
        console.log(`lanzamiento ${contador}: cruz`);
    }
}
while (Lanzo!=1);
 console.log("Total de lanzamientos: "+contador); 
 

 console.log("======CESTA DE COMPRA======");
 let producto;
 let precio;
 let contador=0;  //preferible colocar el "0" para evitar colisiones
 let acumulador=0;
 let continuar;

 do {
    producto = prompt("Introduce el producto");
    precio = Number(prompt("¿Precio de producto?"));
    contador++;
    acumulador+=precio;
    continuar = confirm("¿Quiere añadir otro producto?");
    document.getElementById("compra").innerHTML+=`<p>${producto}: ${precio.toFixed(2)} </p>` 
    console.log(precio);
    console.log(typeof precio);  
    console.log(acumulador);
    console.log(typeof acumulador); 
    
 }
while(continuar);
document.getElementById("compra").innerHTML+=`<p>===========================</p>
 <p> Total de productos: ${contador} </p>
  <p> Total de precio: ${acumulador} </p>`



console.log("======ADIVINA NÚMEROS======");
let intentos= 5;
let numSecre = Math.floor(Math.random() * 20) + 1;
let tuNumero;
do {    
    tuNumero = prompt("Tu número entre 1 y 20");
    if (intentos!==null){
    intentos--;
    
    if (numSecre > tuNumero) {        
        alert(`El número secreto es mayor. Te quedan ${intentos} intentos`);
    } else if (numSecre < tuNumero) {
        
        alert(`El número secreto es menor. Te quedan ${intentos} intentos`);
    } else {
        alert("Acertaste")
    }}
}
while (tuNumero!=null && intentos > 0 && tuNumero != numSecre);


console.log("======CAJERRO AUTOMÁTICO======");
let saldo = 500;
let cantidad;
let ingresos = 0;
let retiros = 0;
let opcion;
let totalIngreso = 0;
let totalRetirada = 0;

do {
    opcion = Number(prompt(`===== MENÚ PRINCIPAL ===== 
    Selecciona una opción:
    1. Consultar saldo 
    2. Ingresar dinero
    3. Retirar dinero 
    0. Salir 
    `));

    switch (opcion) {
        case 1: alert(`Tu saldo actual es: ${saldo}€`);
            break;
        case 2:
            cantidad = Number(prompt("Ingrese cantidad"));
            if (cantidad > 0) {
                alert(`Ingreso de: ${cantidad}€`);
                saldo += cantidad;
                ingresos++;
                totalIngreso += cantidad;
                alert(`Ahora tu saldo es: ${saldo}€`);
            } else {
                alert("Cantidad ingresada no válida")
            }
            break;
        case 3:
            cantidad = Number(prompt("Ingrese cantidad"));
            if (cantidad > 0 && saldo > cantidad) {
                alert(`Ingreso de: ${cantidad}€`);
                saldo -= cantidad;
                retiros++;
                totalRetirada += cantidad;
                alert(`Ahora tu saldo es: ${saldo}€`);
            } else {
                alert("Cantidad ingresada no válida")
            }
            break;
        case 0: alert("Hasta pronto");
            break;
        default: alert("Opción incorrecta");
    }
}
while (opcion !== 0);

console.log(`
    =========RESUMEN DE OPERACIONES=========
    Saldo Inicial: 500€
    Número de ingresos: ${ingresos}
    Total ingresado: ${totalIngreso}€
    Número de retiradas ${retiros}
    Total retirado: ${totalRetirada}€
    Saldo final : ${saldo}€    
    `)


//========== BUBLE FOR ==========
for(let i=0; i<=10; i++){
    console.log(i);

}

let palabra ="Javascript";
for(let i=0; i<palabra.length;i++){
    console.log(`Posición ${i}: ${palabra.charAt(i)}`);
}
*/

for(let i=3; i<=100; i+=3){
    console.log(i);
}