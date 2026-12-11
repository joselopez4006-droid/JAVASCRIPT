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
console.log("===========================");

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


console.log("==========Ejemplo de resultado============");
let num = prompt("Ingrese número de tarjeta de cuenta");
/*let extraer = num.slice(0,11);
let sust = "************";
let sobra = num.slice(12);
let cambio = extraer.replaceAll(extraer,sust);*/
/*
let numsecret = "*".repeat(12)+num.slice(-4);

console.log("Número de ficticio: "+num);
console.log("Tarjeta: "+numsecret);
console.log("===========================");

console.log("======Ejemplo de resultado======");
let nom = prompt("Ingrese nombre").trim();
let apell1 = prompt("Ingrese primer apellido").trim();
let apell2 = prompt("Ingrese segundo apellido").trim();
let evento = prompt("Ingrese nombre de evento").toUpperCase();
let preci = Number(prompt("Ingrese el precio de la entrada"));
let entrad = Number(prompt("Cuantas entradas vas a comprar"));
let localiz = nom.charAt(0)+apell1.charAt(0)+apell2.charAt(0);
let inic = localiz.toUpperCase();
let n1 = Math.floor(Math.random())*10;
let n2 = Math.floor(Math.random())*10;
let n3 = Math.floor(Math.random())*10;
let n4 = Math.floor(Math.random())*10;

console.log("Evento: "+evento);
console.log("Asistente: "+nom+" "+ apell1+" " +apell2);
console.log("Localizador: "+inic+"-"+n1+n2+n3+n4);

let nombre = prompt("Nombre de destinatario");
let tipoFlor = prompt("¿Que tipo de flor es?");
let precioFlor = Number(prompt("¿Precio de cada flor?"));
let numeroFlores = Number(prompt("¿Cuantas flores quieres?"));
const ENVOLTORIO = 2.5;
let precioFinal = (numeroFlores*precioFlor+ENVOLTORIO);

console.log(`
    ==========================
        PEDIDO FLORES
    ==========================
    Para: ${nombre.toUpperCase()}
    Tipo de flor: ${tipoFlor.charAt(0).toUpperCase() + tipoFlor.slice(1).toLowerCase()}
    Número de flores: ${numeroFlores}
    Precio por flor: ${precioFlor}€
    Envoltorio: ${ENVOLTORIO}€
    ----------------------------
    Total del pedido: ${precioFinal.toFixed(2)}€ // .toFixed(2) con dos decimales
    `)
    
// El principito    Antoine de Saint-Exupéry

console.log("======Ejemplo de resultado======");
let nombre = prompt("Nombre de usuario").trim();
let titulo = prompt("Titulo del libro").trim();
let autor = prompt("¿Quien es el autor(a)").trim();
let paginas = Number(prompt("¿Cuántas paginas tiene?"));
const DURACION = 7;
let primLetras = nombre.slice(0,3).toUpperCase()+"-"+ titulo.slice(0,3).toUpperCase()+"-";
let n1 = Math.floor(Math.random()*10+1)*75;
let paginasDia = paginas/DURACION;
console.log(`
    ======== PRÉSTAMO ===========;
    Lector/a: ${nombre}
    Título: ${titulo}
    Autor: ${autor}
    Número de paginas: ${paginas}
    Código: ${primLetras+n1}

    Duración: ${DURACION+" días"}
    Páginas diarias: ${paginasDia.toFixed(0)}
    ================================  
    
    `)*/

/*==================================================================
Nombre: José Gregorio López Gutiérrez
Fecha: 04/12/26
Módulo: MF0951- Integración de componentes software en páginas web
Unidad: UF1305- Programación con leguajes de guión en páginas web
-------------------------------------------------------------------
Solicita el nombre de una persona y el número de pasos que ha realizado durante cinco días.
calcula el total de pasos, la media diaria, el mayor y el menor número de pasos realizados
en un día y la diferencia entre ambos. Suponiendo que cada paso equivale a 0.75 metros,
 calcula la distancia recorrida en kilómetros */
console.log("======Ejemplo de resultado======");
let nombre = prompt("Ingrese su nombre ").trim();
let dia1 = Number(prompt("Número de pasos del día 1"));
let dia2 = Number(prompt("Número de pasos del día 2"));
let dia3 = Number(prompt("Número de pasos del día 3"));
let dia4 = Number(prompt("Número de pasos del día 4"));
let dia5 = Number(prompt("Número de pasos del día 5"));
const PASOS = 0.75;
let totalPasos = dia1+dia2+dia3+dia4+dia5;
let pasosKilom = (totalPasos*0.75)/1000;
let media = totalPasos/5;
let mayor = Math.max(dia1,dia2,dia3,dia4,dia5);
let menor = Math.min(dia1,dia2,dia3,dia4,dia5);
console.log(`
    ======== ACTIVIDAD FÍSICA =========
    Participante: ${nombre}
    
    Lunes: ${dia1}
    Martes: ${dia2}
    Miercoles: ${dia3}
    Jueves: ${dia4}
    Viernes: ${dia5}
    ------------------------------------
    Total de pasos: ${totalPasos}
    Media diaria: ${media}
    Máximo diario: ${mayor}
    Mínimo diario: ${menor}
    Diferencia: ${mayor-menor}
    Distancia recorrida: ${pasosKilom.toFixed(2)+" Km"}
    =========================================
    `)
