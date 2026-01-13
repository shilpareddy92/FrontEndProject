 'use strict';
function add(y) {
  return this.x + y;
}

const obj = { x: 5 };
const boundAdd = add.bind(obj);
console.log(boundAdd(10)); // 15

const rebound = boundAdd.bind({ x: 100 }); // rebounding is not possible but no error
console.log(rebound(1)); //6=>1+5

//in any mode same answer