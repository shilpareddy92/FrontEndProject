/**
 * works with Array
 * This takes call back with two parameters(accumulator, first index)
 * This iterates over an array values with accumulator
 * this returns a single value
 * If initialValue is specified, it is used as the initial value to start the accumulation.
 * The first call to the callbackfn function provides this value as an argument instead of an array value.
 * initialValue is the starting value of the accumulator
 * if accumulator is not initizled
 * It takes the first element of the array as the initial accumulator.
 * If the array has only 1 element, reduce() returns that element.
 * If the array is empty and no initial value is provided → ❌ ERROR!
 * If the array is empty but you give an initial value → ✔ works.
 */

let nums = [1, 4, 5, 6, 7, 9, 2];

let sum = nums.reduce(function (acc, current) {
  acc = acc + current;
  return acc;
}, 0);
console.log(sum);

// Polyfill fof Reduce
Array.prototype.myReduce = function (callback, initialValue) {
  if (this == null || this == undefined) {
    throw new TypeError("Array.prototype.myMap called on null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  if (Array.isArray(this) == true) {
    let accumulator;
    let firstIndex;
    if (arguments.length === 1) {
      if (this.length === 0) {
        throw new TypeError("Reduce of empty array with no initial value"); 
        // correct error for empty array with no initialValue
      }
      //when we dont have two arguments when accumulator is not there
      accumulator = this[0]; //initialize the accumulator with first element of an array
      firstIndex = 1; //Start looping from the second element
    } else {
      accumulator = initialValue; // user provided initialValue
      firstIndex = 0; // start at first element
    }
    for (let i = firstIndex; i < this.length; i++) {
      accumulator = callback(accumulator, this[i]);
    }
    return accumulator;
  } else {
    throw new TypeError(this + "is not an Array");
  }
};

let nums2 = [1, 3, 4, 5];

let sum2 = nums2.myReduce(function (acc, currValue) {
  acc = acc + currValue;
  return acc;
});
console.log(sum2);
