/*analizamos un texto. Solicito al usuario una frase y muestra el número de caracteres, la frase en mayúsculas, en
minúsculas, su primer carácter y su último carácter. Supón que introduce una frase no vacia. 
 
console.log("=======Ejemplo de resultado=======");
let frase = prompt("ingrese una frase");
console.log("Frase: " + frase);
console.log("Número de caracteres: " + frase.length);
console.log("Mayúsculas: " + frase.toUpperCase());
console.log("Minúscula: " + frase.toLowerCase());
console.log("Primer caracter: " + frase.charAt(0));
console.log("ültimo caracter: " + frase[frase.length-1]);
console.log("===========================");

console.log("=======Ejemplo de resultado=======");
let nom = prompt("ingrese su nombre");
let apell = prompt("ingrese su apellido");
let ciud = prompt("ingrese ciudad");

console.log("Nombre: " + nom.trim().toUpperCase());
console.log("Apellido: " + apell.trim().toUpperCase());
console.log("Ciudad: " + ciud.trim().toUpperCase());


console.log("=======Ejemplo de resultado=======");
let nom = prompt("ingrese su nombre");
let apell = prompt("ingrese su primer apellido");
let apell2 = prompt("ingrese su segundo apellido");

console.log("Nombre: " + nom.trim());
console.log("Primer apellido: " + apell.trim());
console.log("Segundo apellido: " + apell2.trim());
console.log("Iniciales: " + nom.trim().charAt(0).toUpperCase() + "."+ apell.trim().charAt(0).toUpperCase() +"."+ apell2.trim().charAt(0).toUpperCase());


console.log("=======Ejemplo de resultado=======");
let nom = prompt("ingrese su nombre");
let apell = prompt("ingrese apellido");
let nombre = nom.trim().toLowerCase();
let apellido = apell.trim().toLowerCase();
console.log("Nombre: " + nombre);
console.log("Apellido: " + apellido);
console.log(nombre.slice(0,3) + apellido.slice(0,3));
console.log("===========================");

//console.log("Nombre de usuario: " + nombusu);

//BUSCAR PALABRAS DENTRO DE UNA FRASE Y PONERLO EN MINUSCULA

console.log("=======Ejemplo de resultado=======");
let fras = prompt("Ingrese una frase");
let palab = prompt("Ingresa una palabra");
let frase = fras.toLowerCase();
let palabra = palab.toLowerCase();
console.log("");

console.log("Esta es la frase: "+ frase);
console.log("Busca esta palabra: "+ palabra);

/*console.log("Contiene la palabra: " + frase.includes(palabra));
console.log("Primera posición: " + frase.indexOf(palabra));
console.log("Segunda posición: " + frase.lastIndexOf(palabra));

let exito = frase.includes(palabra);
(exito)? console.log("La palabra SI aparece"): console.log("La palabar NO aparece");

let primera = frase.indexOf(palabra);
(primera===-1)? console.log("No hay coincidencia"): 
console.log("La coincidencia inicia en la posición: "+ primera);

let segunda = frase.lastIndexOf(palabra);
(primera===segunda)? console.log("Solo hay una aparición de la palabra en la posición: " + primera):
console.log("La última posición de la palabra empieza en: " + segunda);
console.log("===========================");

//EXTRAER PALABRAS DESDE UN LUGAR @

console.log("=======Ejemplo de resultado=======");
let correo = prompt("Ingrese un correo electrónico");
let arroba = correo.indexOf("@");
let punto = correo.lastIndexOf(".");

console.log("Correo: " + correo);
console.log("Usuario: " + correo.slice(0, arroba)); 
console.log("Dominio: " + correo.slice(arroba+1)); 
console.log("Tipo de correo: " + correo.slice(arroba+1,punto)); 

//console.log("Arroba en: " + arroba);

/*===========================
Nombre: José Gregorio López Gutiérrez
Fecha: 10/12/26
Módulo: MF0951- Integración de componentes software en páginas web
Unidad: UF1305- Programación con leguajes de guión en páginas web
-------------------------------------------------------------------
Analizamos un archivo:
Solicita el nombre de un archivo, incluida su extensión.
Obtén por separado el nombre y la extensión.
Utiliza lastIndexOf() para localizar el último punto, ya
que el nombre del archivo podría contener varios.
-------------------------------------------------
=======Ejemplo de resultado=======
Archivo: vacaciones.2026.jpg
Nombre: vacaciones.2026
Extensión: jpg
ES una imagen JPG: true
ES una imagen PNG: false
ES una imagen SVG: false
ES una imagen WEB: false

//EXTRAER PALABRAS

let arch = prompt("Ingrese el nombre de un archivo");
let punto = arch.lastIndexOf(".");
console.log("Nombre del archivo: "+arch);
console.log("Nombre: "+ arch.slice(0,punto));
let exten = arch.slice(punto+1);
console.log("Extensión: " + exten)

console.log("ES una imagen JPG: " + arch.includes("jpg"));
console.log("ES una imagen PNG: " + arch.includes("png"));
console.log("ES una imagen SVG: " + arch.includes("svg"));
console.log("ES una imagen WEB: " + arch.includes("web"));

console.log("===========================");

//SUSTITUIR PALABRAS

console.log("==========Ejemplo de resultado============");
let fras = prompt("Ingrese una frase");
let palab = prompt("Ingrese palabra a sustituir");
let sust = prompt("Ingrese nueva palabra");
let resul = fras.replaceAll(palab, sust);
console.log("Frase original: "+fras);
console.log("Palabra a sustituir: "+palab);
console.log("Nueva palabra: "+sust);
console.log("Resultado: " + resul);             + " " + mayap1 + minap1 + " " + mayap2 + mi
console.log("===========================");*/

//FORMATEAR NOMBRES

console.log("==========Ejemplo de resultado============");
let nom = prompt("Ingrese su nombre");
let apell1 = prompt("Ingrese su primer apellido");
let apell2 = prompt("Ingrese su segundo apellido");

let maynom = nom.trim().slice(0, 1).toUpperCase();
let minnom = nom.trim().slice(1).toLowerCase();
let nomcompleto = maynom + minnom;

let mayap1 = apell1.trim().slice(0, 1).toUpperCase();
let minap1 = apell1.trim().slice(1).toLowerCase();
let ap1completo = mayap1 + minap1;

let mayap2 = apell2.trim().slice(0, 1).toUpperCase();
let minap2 = apell2.trim().slice(1).toLowerCase();
let ap2completo = mayap2 + minap2;


console.log("Nombre introducido: "+nom);
console.log("Nombre introducido: " + apell1);
console.log("Nombre introducido: " + apell2);
console.log("Resultado: " + nomcompleto + " " + ap1completo + " " + ap2completo);


