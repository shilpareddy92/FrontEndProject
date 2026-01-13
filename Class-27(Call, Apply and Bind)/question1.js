"use strict";
function greet(g1, g2) {
  console.log(`${this.name} says ${g1} and ${g2}`); //here is point to global
}

const person = { name: "Alice" };
greet.call(person, "Hi", "Bye"); // Alice says Hi and Bye
greet.call(null, "Hello", "World"); //
/** non strict mode =>undefined says Hello and World this points to Global
 * In Global if we dont find any name its returns undefined
 * strict mode =>null->this.name Cannot read properties of null (reading 'name')
 */
