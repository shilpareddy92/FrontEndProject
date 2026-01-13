greet() // very bad thing to do


console.log(a) 
//var a = 40
 let a = 40//Cannot access 'a' before initialization

function greet(){
    console.log('hello')
}

console.log(a) 
greet()


//how to avoid hoisting of a function  answer isfunction as expressions

console.log(greet2)//undefined
var greet2 = function(a ,b){
    console.log(a , b)
}

console.log(greet2)


console.log(greet3)//undefined
var greet3 = function(){
    console.log('Hello')
}

console.log(greet3)