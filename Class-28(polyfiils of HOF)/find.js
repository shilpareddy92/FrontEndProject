const nums = [5, 12, 8, 130, 44];

const found = nums.find(function (element) {
  return element > 10;
});

console.log(found);

/**
 * 1.works with Array
 * This iterates over an array from left to right
 * Accepts a  call back
 * Callback returns a truthy or falsy value
 * Returns the first element that satisfies the condition
 * Stops iterating once a match is found
 * Returns undefined if no element matches
 **/

Array.prototype.myFind = function (callback) {
  if (this == null || this == undefined) {
    throw new TypeError("Array.prototype.myFind called on null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError(callback + " is not a function");
  }
  if (Array.isArray(this) == true) {
    for (let i = 0; i < this.length; i++) {
      //find passes: element,index,array
      if (callback(this[i], i, this)) {
        return this[i]; // return immediately on first match
      }
    }
    return undefined; // explicit for clarity
  } else {
   throw new TypeError(this + "is not an Array");
  }
};

const result = nums.myFind(function (element) {
  //return element % 5 ==0;
  return element > 100;
});

console.log(result);

