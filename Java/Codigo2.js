//OPERADORES DE COMPARACIÓN 
// let nombre = "Diego"
// if(nombre === "Diego"){
//     console.log("Hola Diego")
// }else if(nombre === "Nico"){
//     console.log("Hola Nico")
// }else{
//     console.log("nombre no encontrado")
// }



//ESTRUCTURAS CONDICIONALES
//JUEGO ADIVINANZAS 
// const numeroSecreto = Math.floor(Math.random()*10+1);
// const numeroJugador= parseInt(prompt("Adivina el numero secreto del 1 al 10"))
// console.log("Este es el numero con le que juegas: " + numeroJugador)

// if(numeroJugador === numeroSecreto){
//     console.log("Felicidades, adivinaste el numero secreto")    
//  } else{
//     console.log("No Adivinaste el numero secreto" + "numero secreto es: " + numeroSecreto)
//  }



//SWITCH
// let exp = "Papaya"
// switch(exp){
//     case"Naranjas":
//         console.log("Las naranjas cuestan $20 el kilo")
//         break;
//     case"Manzanas":
//         console.log("Las Manzanas cuestan $30 el kilo")
//         break;
//     case"Platanos":
//         console.log("Las Platanos cuestan $20 el kilo")
//         break;
//     case"Papaya":
//         console.log("Las papayas cuestan $20 el kilo")
//         break;
//     default:
//         console.log("lo siento no encontre "+ exp)
// }

//FOR
//si queremos imprimir la estructura en forma de lista 
// let list = ["eat", "sleep", "Code", "repeat"];
// for (let i = 0; i<list.length; i++){
//     console.log(list[i]);
// }

//FOR OF 
// let canasta =["Manzana", "pera", "uva"];
// //por cada fruta de la canasta imprimela
// for(fruta of canasta){
//     console.log(fruta);
// }

//FOR IN 
//objeto
const listaDeCompras = {
    manzana: 5,
    pera: 3,
    naranja: 2,
    uva: 1
}


for ( fruta in listaDeCompras){
    //me trae la propiedad: fruta y el valor: cantidad 
    console.log(`${fruta} : ${listaDeCompras[fruta]}`);
}