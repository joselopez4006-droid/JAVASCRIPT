/*console.log(Math.PI);

console.log(Math.sqrt(25));

const PI = 3.1416;
let radio = 5;
let area = PI * radio ** 2;
console.log("");
console.log(area);

let radio = 5;
let area = Math.PI * radio ** 2;
console.log(area);


//potencia
console.log(Math.pow(2,3));

//raiz cuadrada
console.log(Math.sqrt(25));

//maximo valor
console.log(Math.max(10, 25, 8, 17));

//minimo valor
console.log(Math.min(10, 25, 8, 17));

//redondeo
console.log(Math.round(10.267));

//reondeo hacia abajo
console.log(Math.floor(10.25));    
console.log(Math.floor(-10.65));

//elimina decimal
console.log(Math.trunc(-10.65));

//Random - aleatorio


let numer = Math.random() * 10;
console.log(numer)

let numero = Math.floor(Math.random() * 10);
console.log(numero);

let dado = Math.floor(Math.random() * 6) + 1;
console.log(dado);

let minimo = 20;
let maximo = 50;

let numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
console.log(numero);

let numero = 12.56789;

console.log(numero.toFixed(0));  // 13
console.log(numero.toFixed(1));  // 12.6
console.log(numero.toFixed(2));  // 12.57
console.log(numero.toFixed(3));  // 12.568 

let num = Number(prompt("Ingrese un número decimal"));
console.log("Ejemplo de resultado: ");
console.log("Número original: " + num);
console.log("Math.round(): " + Math.round(num));  //Math.ceil() redondeo normal
console.log("Math.floor(): " + Math.floor(num));  //Math.floor() redondeo hacia abajo
console.log("Math.ceil(): " + Math.ceil(num));    //redondea hacia arriba
console.log("Math.trunc(): " + Math.trunc(num));  //Math.trunc()redondeo,omite decimales

let num = Number(prompt("Ingrese un entero positivo"));
console.log("Ejemplo de resultado: ");
console.log("Número: " + num);
console.log("Cuadrado: " + Math.pow(num,2));
console.log("Cubo: " + Math.pow(num,3));
console.log("Raíz cuadrada: " + Math.sqrt(num).toFixed(2));
console.log("Raíz cúbica: " + Math.cbrt(num).toFixed(2)); //cbrt cúbica

let nomb = prompt("Alumno ingrese su nombre");
let nota1 = Number(prompt("Ingrese primera calificación"));
let nota2 = Number(prompt("Ingrese segunda calificación"));
let nota3 = Number(prompt("Ingrese tercera calificación"));
let nota4 = Number(prompt("Ingrese cuarta calificación"));
let maxi = Math.max(nota1, nota2 , nota3 , nota4);
let mini = Math.min(nota1, nota2 , nota3 , nota4);
console.log("Notas: " + nota1 + ", " + nota2 + ", " + nota3 + ", " + nota4 );
console.log("Nota máxima: " + maxi);
console.log("Nota mínima: " + mini);
console.log("Diferencia: " + (maxi - mini));

let media = (nota1 + nota2 + nota3 + nota4)/4;
console.log("Nota media: " + media.toFixed(2));

let temp1 = Number(prompt("Ingrese temperatura ciudad 1"));
let temp2 = Number(prompt("Ingrese temperatura ciudad 2"));
let dif = temp1 - temp2;
console.log("Ejemplo de resultado");
console.log("Temperatura en Córdoba: " + temp1 + " ºC");
console.log("Temperatura en Granada: " + temp2 + " ºC");
console.log("Diferencia de temperatura: " + Math.abs(dif) + " ºC");

let num1 = Math.floor(Math.random() * 6) + 1;
let num2 = Math.floor(Math.random() * 6) + 1;
let num3 = Math.floor(Math.random() * 6) + 1;
let tot = num1+num2+num3;
console.log("Ejemplo de resultado");
console.log("Primer dado: "+num1);
console.log("Segundo dado: "+num2);
console.log("Tercer dado: "+num3);
console.log("Total: "+ tot);
console.log("Valor máximo: "+ Math.max(num1,num2,num3));
console.log("Valor mínimo: "+ Math.max(num1,num2,num3));

let minimo = Number(prompt("Ingrese número minimo"));
let maximo = Number(prompt("Ingrese número máximo"));
console.log("=======Ejemplo de resultado=======");

console.log("Número mínimo: " + minimo);
console.log("Número máximo: " + maximo);

let numero1 = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
let numero2 = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
let numero3 = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;

console.log("El primer número es: " + numero1);
console.log("El segundo número es: " + numero2);
console.log("El tercer número es: " + numero3);

console.log("===========================");


console.log("=======Ejemplo de resultado=======");

let bus = 50;
let cant = Number(prompt("Ingrese número de pasajeros"));
let personas = cant+bus;
let autobuses = Math.ceil (personas/bus);
let plazdis = bus*autobuses;
let plazlib = plazdis-personas;
console.log("Personas: " + personas);
console.log("Autobuses necesarios: " + Math.ceil(autobuses));
console.log("Plazas disponibles: " + plazdis);
console.log("Plazas libres: " + plazlib);
console.log("===========================")


//console.log("Math.ceil(): " + Math.ceil(num)); // redondea hacia arriba

let cantidadsegundos = Number(prompt("Ingrese número de segundos"));
let minutos = Math.floor(cantidadsegundos/60);
let segundosrestantes = cantidadsegundos%60;
let horas = Math.floor(minutos/60);
let minutosrestantes = minutos%60;

console.log("Son; " + Math.floor(horas) +" horas");
console.log("Son; " + Math.floor(minutos) +" minutos");
console.log("Son; " + Math.floor(segundosrestantes) +" segundos");*/



