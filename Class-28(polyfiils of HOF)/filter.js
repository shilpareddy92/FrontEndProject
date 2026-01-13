/**
 * 1.works with Array
 * This iterates over an array
 * This takes call back
 * returns a new Array without modifying the original one
 * take care of the boolean condition
 * if true you add the element in array if false you discard the element
 **/

let nums = [1, 4, 5, 6, 7, 9, 2];

let evenArr = nums.filter(function (num) {
  return num % 2 == 0;
});

console.log(evenArr);
Array.prototype.myFilter = function (callback) {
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
      if (callback(this[i])) {
        resultantArray.push(this[i]); //just verify the condition  push filtered value one time
      }
    }
    return resultantArray;
  } else {
    throw new TypeError(this + "is not an Array");
  }
};

let nums2 = [1, 5, 6, 7, 9, 10, 12];

let result = nums2.myFilter(function (num) {
  return num % 3 == 0;
  //return num < 5;
});

console.log(result);
