const Person ={
    name:"john",
    age:25
}

console.log(Person)
let result = Person.hasOwnProperty("age")
console.log(result)//true

result = Person.hasOwnProperty("phone")
console.log(result)//false

//esult= Person.map()//script.js:13 Uncaught TypeError: Person.map is not a function at script.js:13:16

//we can access above method as we have this method in Prototype

const arr = [1,2,3]
console.log(arr)
console.log(arr.length);


function test(){
    console.log("hi")
}

test()

console.log(test)
/* outputƒ test(){
    console.log("hi")
}*/

console.log(test.prototype);

//an object, array and funcation can have prototypes