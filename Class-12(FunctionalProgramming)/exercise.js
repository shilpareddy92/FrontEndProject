let myRadiusArray = [2, 3, 4, 5, 8];

// write functions that will calculate area ,
// circumference and diameter of these circles
// you have to return a new array

// 3 functions

function calculateCircum(radiusArr) {
  let result = [];
  for (radius of radiusArr) {
    result.push(2 * 3.14 * radius);
  }
  return result;
}

function calculateArea(radiusArr) {
  let result = [];
  for (radius of radiusArr) {
    result.push(3.14 * radius * radius);
  }
  return result;
}

function calculateDiameter(radiusArr) {
  let result = [];
  for (radius of radiusArr) {
    result.push(2 * radius);
  }
  return result;
}

let circumferences = calculateCircum(myRadiusArray);
console.log("Circumferences -> ", circumferences);

let areas = calculateArea(myRadiusArray);
console.log("areas -> ", areas);

let diameters = calculateDiameter(myRadiusArray);
console.log("Diameters -> ", diameters);
