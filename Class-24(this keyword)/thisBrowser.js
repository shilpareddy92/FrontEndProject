// 1. this in global
console.log(this); //window

// 2nd
function test() {
  console.log(this); // window
}
test();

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

obj2.fn()();// window

// 5 fn inside an nested object

let obj3 = {
    name : 'Steve',
    address : {
     city : 'Mumbai',
     fn : function(){
        console.log(this)
     }
    }
}

obj3.address.fn()//{ city: 'Mumbai', fn: [Function: fn] }

