// objects // Object are just key value pair of a speific Enitity
// collection of different data types (same as array) but array are index based
// where as objects are key based (key are custom user defined)

// 1 - using new keyword
const user = new Object();
console.log(user);

// // 2 - object literals
const user1 = {};
console.log(user1);

// car
// person
// city

// car - color , company , name , topSpeed
// person - name , gender , age
// city - name , state , country , pincode

// create a simple object of a car

let car = {
    color : 'Red',
    name : 'Bugatti',
    topSpeed : '250km/hr',
    isGeared : false,
    doors : 2
}

 console.log(car)
//// Create an Object for Captain America
 let cap = {
  name: "Steve Rogers",
  age: 105,

  friends: ["Bucky", "Bruce Banner", "Tony Stark"],

  address: {
    country: "USA",
    city: {
      name: "Brooklyn",
      pincode: 123456,
    },
  },

  isAvenger: true,
}

console.log(cap)

// How to access object properties and how to maipulate them

// access properties - dot notation , bracket notation

// dot notation
console.log(cap.age)
console.log(cap.friends)
console.log(cap.address.city.name)
console.log(cap.address.city)
// bracket notation
console.log(cap['address'])
// bracket notation
console.log(cap['address']['country'])

// add captain america movies
cap.movies = ['civil war' , 'infinity war', 'winter soldier']
cap.movies.pop()

cap.isAvenger = false

console.log(cap)

// delete props from object

delete cap.age

console.log(cap)