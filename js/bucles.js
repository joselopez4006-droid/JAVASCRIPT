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
*/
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