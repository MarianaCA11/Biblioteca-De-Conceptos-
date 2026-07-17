// //PROMESAS
// const promise = new Promise((resolve, reject)=>{
//     setTimeout(()=>{
//         let operationsSuccessful = true;
//         if(operationsSuccessful){
//             resolve("la operación fue exitosa")
//         } else {
//             reject("Falló la operación")
//         }
//     },2000);
// })

// promise 
//     .then((mensaje)=>{
//         console.log(mensaje)
//     })
//     .catch((error)=>{
//         console.log(error)
//     })


//2.PROMESA

// function fetchData(){
//     fetch("https://rickandmortyapi.com/api/location")
//         .then((response)=> response.json())
//         .then((data)=> console.log(data))
//         .catch((error)=>console.log(error))
// }



//PASAR A ASYNC
// async function fetchData(){
//     try {
//         //fetch es la web api a consumir 
//         //await es elque espera que se resuelva la promesa
//         let response = await fetch("https://rickandmortyapi.com/api/location")
//         //si funciona se genera un json
//         let data = await response.json()
//         //despues la respuesta se guerdara en la variable data y se imprimira
//         console.log(data)
//     } catch (error) {
//         console.log(error)
//     }
// }

const urls =[
    "https://rickandmortyapi.com/api/location",
    "https://rickandmortyapi.com/api/episode",
];
async function fetchNewData() {
    try {
        for await(let url of urls) {
            let response = await fetch(url);
            let data = await response.json();
            console.log(data)
        }
    }catch(error){
        console.log(error)
    }   
}
