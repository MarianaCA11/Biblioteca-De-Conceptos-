//RETO 



/* 
Requerimientos del reto:

1. El usuario debe poder ingresar su usuario y contraseÃ±a
2. El sistema debe ser capaz de validar si el usuario y contraseÃ±a ingresados por el usuario existen en la base de datos
3. Si el usuario y contraseÃ±a son correctos, el sistema debe mostrar un mensaje de bienvenida y mostrar el timeline del usuario.
4. Si el usuario y contraseÃ±a son incorrectos, el sistema debe mostrar un mensaje de error y no mostrar ningun timeline.

*/
const usersDatabase = [
  {
    username: "andres",
    password: "123",
  },
  {
    username: "caro",
    password: "456",
  },
  {
    username: "mariana",
    password: "789",
  },
];

const usersTimeline = [
  {
    username: "andres",
    timeline: "Me encata Javascript!",
  },
  {
    username: "caro",
    timeline: "Bebeloper es lo mejor!",
  },
  {
    username: "mariana",
    timeline: "A mi me gusta mÃ¡s el cafÃ© que el tÃ©",
  },

];

let bool =  true
//esto se asigna antes de crear el while
while (bool){
    //se usa prompt para recibir información
    let nombre = prompt("¿cual es tu nombre?");
    let contraseña = prompt("¿cual es tu contraseña");
    //se debe instancia afuera encontrado para poder ser usado globalmente en diferentes estructuras 
    let encontrado = false;

    //como userdatabase es un array de objetos debo ponerlo como length para poder recorrer en forma de numeros 
    for(let i =0 ; i<usersDatabase.length; i++){
        //debo de llamar a al arreglo y el nombre segun el espacio en el que se encuentre 
        if(usersDatabase[i].username === nombre && usersDatabase[i].password === contraseña){
             encontrado = true;
             //este break solo rompe el for no el while
            break;
        } 
    }
    // = uno solo asigna tres comparan 
    if(encontrado === true){
         for(let i = 0; i<usersTimeline.length; i++){
                if(usersTimeline[i].username === nombre){          
                console.log("Bienvenido "+ usersTimeline[i].username + " " + usersTimeline[i].timeline)
                bool = false
                break
            }
        }
    }else{
        console.log("Ocurrio un error vulve a intentaro")
    }
}
    





 