"use strict";
function sum(a, b, c) {
  return a + b + c;
}

console.log(sum.apply(null, [1, 2, 3])); // 6
console.log(sum.apply({ a: 10 }, [4, 5, 6])); // 15

//in any mode same answer
//when we use any of (call, apply, bind) this pointing will change
//here we dont have  keyword so NO object to point