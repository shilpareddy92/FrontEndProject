//The array is a data structure to store multiple values of multiple 
// data types. The elements are stored in an indexed manner.
 let data = [1 ,'scaler' ,true ,null ,undefined] // indexed
let arr = [1, 'Scaler', true, undefined, null, [1, 2, 3] ,function(){}]

console.log(data)


// length of the array

console.log(data.length)

// methods and properties of an array

// 1. How to access array elements

 console.log(data[1])


  // methods to do operations an array 

 let cars = ['BMW' , 'Toyota' , 'Urus']
console.log(cars)

 // push method //  push method allows you to add a value at the end of an array
 cars.push('Audi')
 console.log(cars)
// pop method
cars.pop()
console.log(cars)
cars.pop()
console.log(cars)
//  pop method allows you to delete a value at the end of an array


//unshift
//Inserts new elements at the start of an array, and returns the new length of the array.
cars.unshift('Mercedes')
console.log(cars)

// shift method
 //Inserts new elements at the start of an array, and returns the new length of the array.
cars.shift()
console.log(cars)

cars.shift()
console.log(cars)
cars.shift()
console.log(cars)
cars.shift()
console.log(cars)


// split and join - this we can use to add or deleet something from between
// splice

let arr1 = [20 , 30 , 40 , 50 , 60 , 70]
arr1.splice(1,3)
arr1.push(400)
console.log(arr1)


let arr2 = arr1.splice(0 ,3)

console.log(arr1) // [ 50, 60, 70, 400 ]

console.log(arr2) // [ 20, 30, 40 ]

