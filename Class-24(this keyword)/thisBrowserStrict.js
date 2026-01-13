'use strict'

console.log(this) // window

// 2. function 

function test(){
    console.log(this)//undefined
}

test()

// 3rd - fn inside an obj

let obj = {
  name: "Adam",
  age: 25,

  fn: function () {
    console.log(this); ////{ name: 'Adam', age: 26, fn: [Function: fn] } object itself
  },
};

obj.fn();

// 4th nested function in object
var obj2 = {
  name: "Adam",
  age: 26,
  fn: function () {
    return function nestedfn() {
      console.log(this);
    };
  },
};

obj2.fn()();