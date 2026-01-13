//The function is an abstract body and inside that body particular logic is written and that function expects some values which are known as parameters of the function. At the time of invoking the function we need to pass those values as an argument
// .

// prints a greeting (hello)
function greet(){
    console.log('Hello')
}
greet()

// function accepting parameters
function ServeBeverage(drink, quantity){
    console.log('I want '+ quantity + " " + drink)
}
// calling function by passing arguments
ServeBeverage('coffee',4) // print I want 4 coffee


function add( a ,  b){
  return  a+b  // scaler+ 4
}
console.log(add(3,4))


let sum = add('scaler' , 4)

console.log(sum+8)

//We can write functions inside the variable in JavaScript. That's why it is known as first-class citizens. Example
let sayHi=function(){
    console.log('mrinal says hi')
}
// calling function
sayHi()
function divide(a , b){
    return a/b
}

let out = divide('scaler' , 5)

console.log(out)


console.log(divide(5,0))
