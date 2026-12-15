/*
let opcion = 3;
switch (opcion) {
    case 1:
        console.log("Opción 1");
        break;
    case 2:
        console.log("Opción 2");
        break;
    case 3:
        console.log("Opción 3");
        break;
    default:
        console.log("Te has pasado de rango");
}
        

console.log("======LAS ESTACIONES DEL AÑO======");
let mes = Number(prompt("INGRESE NÚMERO DE MES"));

switch (mes) {
    case 12:
    case 1:
    case 2:
        if (mes === 12) {
            console.log("Es diciembre");
        } else if (mes === 1) {
            console.log("Es enero");
        } else {
            console.log("Es febrero");
        }
        alert(" Es invierno");
        break;
    case 3:
    case 4:
    case 5:
        alert("Es primavera");
        break;
    case 6:
    case 7:
    case 8:
        alert("Es verano");
        break;
    case 9:
    case 10:
    case 11:
        alert("Es otoño");
        break;

}
//console.log("No has introducido una opción válida");

console.log("======RESTAURANTE======");
let opcion = Number(prompt(`
    hoy tenemos:
    1. Hamburguesa (8.50€)
    2. Pizza (10.00€)
    3. Ensalada (6.50€)
    4. Pasta (9.00€)

    ¿Que desea comer?    
    `));

    let nombre;
    let precio;

switch (opcion) {
    case 1:
        nombre="Hamburguesa";
        precio=8.50;
        break;
    case 2:
        nombre="Pizza";
        precio=10.00;
        break;
    case 3:
        nombre="Ensaladaa";
        precio=6.50;
        break;
    case 3:
        nombre="Pasta";
        precio=9.00;
        break;
        default:
        alert("No ha introducido una opción correcta");
}
if (opcion>=1 && opcion<=4){
    let cantidad = Number(prompt("¿Cuantas unidades quiere?"));
    let bebida = confirm("¿Quiere bebida?");
    let precioTotal;
    let precioBebida = 0;
    let precioMenu = precio * cantidad;
    if (bebida){
        precioBebida = cantidad * 2;
        ;
    }
    precioTotal = precioMenu + precioBebida
    alert(`
        =========RESTAURANTE=======
        plato : ${nombre}
        Cantidad : ${cantidad}
        Precio por plato : ${precio}
        Subtotal : ${precioMenu}
        Bebida : ${precioBebida}
        ------------------------------
        Precio total : ${precioTotal}
        `)
}                  

let nombre = prompt("¿Cuál es tu nombre?");
let personaje = prompt(`¿Que personaje deseas?:
    Guerrero
    Mago
    Arquero
    `).trim();

let vidaJugador=0;
let fuerzaJugador=0;
let vidaEnemigo=100;
let fuerzaEnemigo=Math.floor(Math.random()*(40-20+1)+20);

switch (personaje.toLowerCase()) {
    case "guerrero":
        vidaJugador=100;
        fuerzaJugador=30;
        break;
    case "mago":
        vidaJugador=80;
        fuerzaJugador=40;
        break;
    case "arquero":
        vidaJugador=90;
        fuerzaJugador=35;
        break;


    default:
        console.log("No ha introducido una opción correcta");
}
console.log("Primera ronda");
vidaEnemigo-=fuerzaJugador;
console.log("La vida del enemigo querdo en: "+vidaEnemigo);
vidaJugador-=fuerzaEnemigo;
console.log("La vida del jugador querdo en: "+vidaJugador);

if(vidaEnemigo===vidaEnemigo){
    console.log("Empate");
}else if (vidaEnemigo>vidaJugador){
    console.log("Perdiste");
} else{
    console.log(nombre+" Ganaste!!!");
}

console.log(`
    ====ESTADISTICAS====
    JUGADOR:
    VIDA: ${vidaJugador};
    Fuerza: ${fuerzaJugador};
    -------------------------
    ENEMIGO:
    VIDA: ${vidaEnemigo};
    Fuerza: ${fuerzaEnemigo};
    `);
*/

