// const persona= { 
//     nombre: "jhon",
//     edad: 30,
//     direccion: {
//         calle:"avenida 30",
//         ciudad: "CDMX",
//     },
//     saludar(){
//         console.log("hola mi nombre es "+persona.nombre)
//     },
// };
// console.log(persona);
// persona.saludar();

// //agregar propiedades a el objeto 
// persona.telefono="55555555";
// console.log(persona.telefono);

// //agregar funciones 
// persona.despedir = ()=>{
//     console.log("Adios")
// };
// persona.despedir();

// //borrar propiedades y metodos 
// delete persona.telefono;
// delete persona.despedir;

// function Persona(nombre, apellido, edad){
//   this.nombre = nombre; 
//   this.apellido = apellido;
//   this.edad = edad;
// }

// //instancias 
// const persona1 = new Persona("juan","perez",30)
// console.log(persona1)

// const persona2 = new Persona("diego","De granda",35)
// console.log(persona2)

// //agregar propiedades en la función constructora 
// //prototipo es la copia de la función 
// Persona.prototype.telefono = "55555555";

// //Agrgar propiedada a el objeto original 
// Persona.nacionalidad = "Mexicano";

// //Agregar función 
// Persona.prototype.saludar = Function(){
//     console.log("hola me llamo " + this.nombre +" "+ this.apellido)
// }
// persona1.saludar();



//CLASES 

// class Persona {
//     //se va a sacaar un metodo constructor para definir como se dene de configurar 
//     // los elementos de persona 
//     constructor(nombre,edad){
//         this.nombre = nombre;
//         this.edad = edad 
//     };
//     saludar() {
//         console.log("hola mi nombre es el" + this.nombre + " y tengo")
//     }
// };

// const persona1 =  new Persona("mariana", 25);
// persona1.saludar();



//HERENCIA Y PROTOTIPO
class Animal{
    constructor(nombre, tipo){
        this.nombre= nombre;
        this.tipo = tipo;
    };
    emitirSonido(){
        console.log("El animal emite algun sonido")
    };
};

class Perro extends Animal{
    constructor(nombre, tipo, raza){
        super(nombre, tipo);
        this.raza = raza;
    }
//Se sobreescribe el metodo de la clase padre 
    emitirSonido(){
        console.log("El perro ladra")
    }
    correr(){
        console.log(this.nombre + "Corre alegremente")
    }
}

const perro1 = new Perro ("bobby","perro", "pug ");
console.log(perro1);
perro1.correr();
perro1.emitirSonido();

