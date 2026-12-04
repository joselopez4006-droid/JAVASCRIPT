/*let nombre = prompt("Ingresa tu nombre");
let apellidos = prompt("Ingresa tus apellidos");
let edad =Number(prompt("Ingresa tu edad"));
let localidad = prompt("Ingresa tu localidad");
let profesion = prompt("Ingresa tu profesion");

console.log("Nombre: " + nombre);
console.log("Apellidos: " + apellidos);
console.log("Edad: " + edad + " años");
console.log("Localidad: " + localidad);
console.log("Profesión: " + profesion);

let nombre = prompt("ingrese su nombre");
let edad = Number(prompt("Ingrese su edad"));

console.log(nombre + " actualmente tiene "+ edad + " años")
console.log("En tu próximo cumpleaños tendrás " + (edad + 1) + " años")


let uno =Number(prompt("Ingresa primer número"));
let dos =Number(prompt("Ingresa segundo número"));

let suma = uno+dos;
let resta = uno+dos;
let multiplicacion = uno+dos;
let division = uno+dos;

console.log("Suma: "+ suma);
console.log("Resta: "+ resta);
console.log("Multiplicación: "+ multiplicacion);
console.log("División: "+ division);

let base =Number(prompt("Ingresa la base"));
let altura =Number(prompt("Ingresa la altura"));
let area = base*altura;
let perimetro = 2 * (base + altura);

console.log("--------CALCULADORA------")

console.log("Base: " + base);
console.log("Altura: " + altura);
console.log("");
console.log("Área: " + area + " cm2");
console.log("Perimetro: " + perimetro + " cm");

console.log("-----------------------")

let nombre = prompt("Ingrese su nombre");
let uno = Number(prompt("nota uno"));
let dos = Number(prompt("nota dos"));
let tres = Number(prompt("nota tres"));
let media = (uno+dos+tres)/3;

console.log("--------CALIFICACIONES------");

console.log("Alumno/a: " + nombre);
console.log("");
console.log("Primera nota: " + uno);
console.log("Segunda nota: " + dos);
console.log("Tercera  nota: " + tres);
console.log("");
console.log("Nota media: " + media);

console.log("-----------------------");

let producto = prompt("Tipo de producto");
let uni = Number(prompt("precio"));
let cantidad = Number(prompt("cantidad"));
let total = uni*cantidad;

console.log("-------TICKET DE COMPRA------");

console.log("Producto: " + producto);
console.log("Precio por unidad: " + uni +"€");
console.log("Cantidad: " + cantidad + " unidades");
console.log("-----------------------");
console.log("Importe total: " + total + "€");
console.log("-----------------------");

let horas = prompt("ingrese horas");
let min = horas*60;
let seg = min*60;

console.log("=======CONVERSOR DE TIEMPO=======");
console.log("");
console.log("Horas introducidas: " + horas +" horas");
console.log("3 horas en minutos: " + min + " minutos");
console.log("3 horas en segundos: " + seg + " segundos");
console.log("");
console.log("===================================");

let radio = Number(prompt("Ingrese el radio"));
const PI = 3.1416;
let area = PI * (radio**2);  /*no es necesario poner () para radio porque potencia se opra primero
let perim = 2 * PI * radio;

console.log("=======CIRCULO=======");
console.log("");

console.log("Radio: " + radio + " cm");
console.log("Área: " + area + " cm\u00B2");
console.log("Perímetro: " + perim + " cm");

console.log("");
console.log("=========================");

let cara = Number(prompt("Ingrese la cantidad de caramelos"));
let pers = Number(prompt("Ingrese la cantidad de personas"));
let sobra = cara % pers;

console.log("=======REPARTO DE CARAMELOS=======");
console.log("");

console.log("Nùmero de caramelos: " + cara);
console.log("Nùmero de personas: " + pers);
console.log("Caramelos sobrantes: " + sobra);

console.log("");
console.log("======================");

let punt = 100;
let vid = 3;

let cons50 = punt+=50;
let pvid1 = vid--;
let cons25 = cons50+=25;
let por2 = cons25*=2;

console.log("Nùmero de puntos: " + cons50);
console.log("Nùmero de vidas: " + pvid1);
console.log("25 puntos conseguidos: " + cons25);
console.log("puntos conseguidos x 2: " + por2);*/

console.log("=======CAJA REGISTRADORA=======");
console.log("");
let caja = 200;
console.log("Dinero inicial: " + caja +("€"));
console.log("");
let prim = Number(prompt("Ingrese la cantidad de primera venta"));
let seg = Number(prompt("Ingrese la cantidad de segunda venta"));
let ter = Number(prompt("Ingrese la cantidad de tercera venta"));
let dev = Number(prompt("Ingrese la cantidad a devolver"));

console.log("Primera venta: " + prim);
console.log("Dinero en caja: " + (caja+=prim));
console.log("");
console.log("Segunda venta: " + seg);
console.log("Dinero en caja: " + (caja+=seg));
console.log("");
console.log("Tercera venta: " + ter);
console.log("Dinero en caja: " + (caja+=ter));
console.log("");
console.log("Devolución: " + dev);
console.log("Dinero en caja: " + (caja-=dev));
console.log("");

console.log("=======CIERRE DE CAJA=======");
console.log("");
console.log("Dinero total: " + caja);
