/**
 * works with Array
 * This iterates over an array
 * This takes call back
 * returns a new Array without modifying the original one
 */

let nums = [1, 2, 3, 4]; // 4
let obj = {
  name: "John",
};

let squareArry = nums.map(function (num) {
  return num * num;
});

// console.log(nums)
// console.log(squareArry)

// Polyfill of Map

//console.log(Array.prototype)

Array.prototype.myMap = function (callback) {
  if (this == null || this == undefined) {
    throw new TypeError("Array.prototype.myMap called on null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  if (Array.isArray(this) == true) {
    let resultantArray = []; // created the resulatant Array
    //here this will call current objects on which method is called num.myMap here this points to num
    for (let i = 0; i < this.length; i++) {
      resultantArray.push(callback(this[i])); //just return whatever is the callback push each and every value one time
    }
    return resultantArray;
  } else {
    throw new TypeError(this + "is not an Array");
  }
};

//console.log(nums); //forall Arrays  myMap is added
let myMapArraySquared = nums.myMap(function (num) {
  return num + 2;
  //return num * num *num;
});

console.log(myMapArraySquared); //[ 3, 4, 5, 6 ]

let a = function () {
  console.log("hello");
};

console.log(typeof a);

let b='45'
console.log(typeof b);

let c=44
console.log(typeof b);
