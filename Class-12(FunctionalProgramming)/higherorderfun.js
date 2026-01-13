let myRadiusArray = [2, 3, 4, 5, 8];
function calculate(radiusArr, cb) {
  let result = [];
  for (radius of radiusArr) {
    result.push(cb(radius));
  }
  return result;
}

function calculateArea(radiusArr) {
  return 3.14 * radiusArr * radiusArr;
}

function calculateCircum(radiusArr) {
  return 2 * 3.14 * radiusArr;
}

function calculateDiameter(radiusArr) {
  return 2 * radiusArr;
}


const circumferences = calculate(myRadiusArray, calculateCircum);
console.log("circumferences ->", circumferences);

const areas = calculate(myRadiusArray, calculateArea);
console.log("areas ->", areas);

const diameters = calculate(myRadiusArray, calculateDiameter);
console.log("diameters ->", diameters);
