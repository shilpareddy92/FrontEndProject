// Variables in JS
// loosely type langauge
//Variables are a memory space in a system that is used to store values.
//bucket for storing data
//The var keyword allows the re-declaration of variables. 
// In ES6, two keywords: let and const were introduced which does not allow the re-declaration of variables. (ES stands for Ecma Script which is a set of rules defined for JavaScript which keeps getting updated)
var a = 20; // number


var b = "scaler"; // string
var f = "a"; // string

var c = true; // boolean

var g; // undefined

var h = null;

var d = 12.123; // number

console.log(typeof a , a);
console.log(typeof b , b);
console.log(typeof c , c);
console.log(typeof d , d);
console.log(typeof f , f);
console.log(typeof g , g);
console.log(typeof h , h);

// Number - Int , Float , Double , decimal , power
// String - char , string
// Boolean - true and false
// Null
// Undefined

/* Let's understand it using a chart:

    |Re-declaration|Re-Initialization|TDZ
var	|Yes	       |Yes     |NO
let	|No	            |Yes     |Yes
const|No	        |No      |Yes
*/


var a = true
console.log(a)

var a = false
console.log(a)

let is = 'Delhi'
console.log(is)

/*let a = 'Mumbai'
console.log(a)Identifier 'a' has already been declared*/