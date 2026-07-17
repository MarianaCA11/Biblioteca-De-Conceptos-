//ARRAYS 
//como crear un array 
//1. New Array() or Array()
// const fruit = Array("aple","banana", "orange")
// console.log(fruit)

// const number = Array(1,2,3,4,5)
// console.log(number)
// //2. Array literal sytax
// const oneNumber = [4]
// console.log(oneNumber)

// const emptyArray =[]
// console.log(emptyArray)

// const sport = ["soccer", "tennis", "rugby"]
// console.log(sport)

// const recipeIngredients = [
//     "flour",
//     true,
//     2,
//     {
//         ingredient: "milk", quantity:"1 cup"
//     },
//     false
// ]
// console.log(recipeIngredients)

// //PROPIEDADES 
// //accecing Arrays Elements 
// const firtFruit = fruit[0]
// console.log(fruit)

// //length property 
// const numberOfFruits= fruit.length
// console.log(numberOfFruits)

// //Mutability (Agregar)
// fruit.push("watermelon")
// console.log(fruit)

// //Inmutability
// const newFruits = fruit.concat(["greap", "kiwi"])
// console.log(fruit)
// console.log(newFruits)

// //Cheking arrays with Array.isArray()
// const isArray = Array.isArray(fruit)
// console.log(isArray)


// const numberArray = [1,2,3,4,5]
// let sum= 0 
// for (let i =0; i<numberArray.length; i++){
//     sum += numberArray[i]
// }

// console.log(sum)



//METODOS QUE MODIFICAN EL ARRAY ORIGINAL (MUTABILIDAD)
//PUSH()
// const countries = ["USA", "Canada", "Uk"]
// const newCountries = countries.push("germany", "Australia")

// //POP()
// const removedContry =countries.pop()

// MAP 
const number = [1,2,3,4,5]
const squerNumbers = number.map(num => num*num)

console.log(number)
console.log(squerNumbers)

//FOREACH()
const colors = ["red", "pink", "blue"]
const iteratedColors = colors.forEach(color => console.log(color))