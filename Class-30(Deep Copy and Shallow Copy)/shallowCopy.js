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


let zoo2={...zoo1}// // Shallow Copy

console.log("This is Zoo1 -> " , zoo1)
console.log("This is Zoo2 -> " , zoo2)

zoo2.name = 'Brazil Zoo' //it wont change zoo1 value
zoo2.location = 'Brazil' //it wont change zoo1 value
zoo2.animals[2].species='Zebra'//it changed zoo1 value
zoo2.animals[2].food='Grass and Leaves'//it changed zoo1 value

console.log("====================After the change===========")
//1.it wont change zoo1 beacuse Spread operator creates a NEW object (zoo2)
// but copies REFERENCES for nested objects/arrays
//both point to different address(reference) so values wont change for zoo1
//2.when we have nested level spread operator does not work
//because  Objects and arrays are stored in HEAP memory
// Variables store REFERENCES in stack(memory allocation of Refernce datatypes)
console.log("This is Zoo1 -> " , zoo1)
console.log("This is Zoo2 -> " , zoo2)