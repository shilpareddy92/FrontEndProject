// console.log("Start");

// function foo() {
//   console.log("Hello");
// }
// foo();
// console.log("End");

// console.log("Start");

// function sayHello() {
//   console.log("Hello");
// }
// // . when we execute the setTimeout function, 
// // it is bound to call the cb function after 5 secs(5000 milliseconds). 
// // since it is a non blocking function, execution moves ahead 
// // and starts executing other task. this task moves to web API
// //It is browser functionality
// setTimeout(sayHello, 5000);

// console.log("End");


console.log("Start");

setTimeout(function() {
  console.log("Hello");
}, 2000);//0

console.log("End");