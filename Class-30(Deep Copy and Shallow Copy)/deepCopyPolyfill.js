let zoo1 = {
  name: "Amazing Zoo",
  location: "Melbourne",

  animals: [
    {
      species: "Lion",
      food: "Meat",
    },

    {
      species: "Panda",
      food: "Leaves and Fruits",
    },

    {
      species: "Bear",
      food: "Fruits and Honey",
    },
  ],
};
/**
 * the input can be an object or array
 * Always identify the Object and Array
 * iterate in all levels for cloning
 */

let dataArray = [1, (2)[(3, 4, ["adam", "john"])], 5, 6]; //nested Array also allowed
function deepClone(value) {
  if (typeof value !== "object") {
    return value;
  }

  //if it is an array
  if (Array.isArray(value)) {
    let result = [];
    for (let i = 0; i < value.length; i++) {
      result[i] = deepClone(value[i]);
    }
    return result;
  }
  //it it is an object
  let obj = {};
  for (let key in value) {
    //if (value.hasOwnProperty(key)) {//if objects has key or not
      obj[key] = deepClone(value[key]);
    //}
  }
  return obj;
}

let clonedObj = deepClone(zoo1)
console.log(zoo1)
console.log(clonedObj)

clonedObj.name = 'Brazil'
clonedObj.animals[1].species = 'Girrafe'

console.log(zoo1)
console.log(clonedObj)

let obj = {
    name : 'John',
    age : 27
}

let has = obj.hasOwnProperty('phone')
console.log(has)


let arr = [1 ,2 ,3 ,4]
console.log(typeof arr)

console.log(Array.isArray(arr))
console.log(Array.isArray(zoo1))
