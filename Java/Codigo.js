//console.log('hola mundo')

//VARIABLES 
//let cajaDeAndy='wody'
//console.log(cajaDeAndy)
//CONSTANTE 
// const pi=3.14



//DATOS
// //PRIMITIVOS 
// //String 
// let nombre ='tere'
// //number 
// let edad = 25
// //boolean 
// let esMayorDeEdad = true 
// //null
// let noHayValor = null
// //Undefined
// let noDefinido = undefined
// //symbol
// let simboloUnico = Symbol('unico')
// //bigint
// let numeroMasGrande = 2n 



// //COMPLEJOS 
// //Object 
// let carro = {
//     marca: 'tesla',
//     modelo:'model S'
// }
// //array 
// let frutas = ['manzana','banano','Uvas']
// //fuction 
// function saludar(){}

//FUNCIONES STRING 
//CONCATENACION 
// let string ='hola, mundo'
// let string2 ="javascript es genial"
// let string3= string +" "+ string2
// console.log(string3)

//LOGITUD MENSAJE 
// let frase = "javaScript es Extremadamente Genial"
// console.log(frase.length)


// //MAYUSCULAS Y MINUSCULAS 
// let frase = "javaScript es Extremadamente Genial"
// // Minusculas 
// console.log(frase.toLocaleLowerCase())
// //Mayusculas 
// console.log(frase.toUpperCase)
// //solo poner una parte de la frase 
// console.log(frase.substring(0, 10))

// //Tipo entero y decimal 
// const entero = 42
// const decimal = 3.14 
// console.log(typeof entero, typeof decimal)

// //Notación cientifica 
// const cientifico = 5e3

// //Infinitos y NaN 
// const infinito = Infinity
// const noEsUnNumero = NaN

// //OPERACIONES ARITMETICAS 
// //1. suma, resta, multiplicacion y División 
// const suma = 3+4
// const resta = 4-4
// const multiplicacion = 4*7
// const división = 16/2

// //2. Módulo y Exponenciación 
// // sirve para saber si un numero es multiplo de otro 
// const modulo = 15 % 8 
// const Exponenciación= 2**8

// //Precisión 
// const resultado= 0.1 + 0.2
// console.log(resultado.toFixed(1))
// console.log(resultado === 0.3)

// //operaciones Avanzadas 
// const raizCuadrada = Math.sqrt(16)
// const valorAbsoluto = Math.abs(-7)
// const aleatorio = Math.random()

//CONVERSION DE TIPOS 
//EXPLICITA
const string= '42'
const integer = parseInt(string)

//conversion a float 
const stringDecial = '3.14'
const float = parseFloat(stringDecial)

//convertir de binario a decimal  
const binary ='1010'
const decimal = parseInt(binary,2)

// IMPLICITA
// conversion de concatenar string 
const sum = '5' + 3
console.log(sum)

//conversion de concatenar string de bolean 
const sumWhitBoolean = '3' + true 
console.log(sumWhitBoolean)
