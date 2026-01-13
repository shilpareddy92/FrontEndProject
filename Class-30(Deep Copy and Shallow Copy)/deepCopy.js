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

  // zooDetails:function(){
  //   console.log(`${this.name}`)
  // }// parse of methods not Possible in both approaches 
};
//deep copying an object
//Approach1: Json.strinfy and parse

// let zooJsonString = JSON.stringify(zoo1);
// let zoo2 = JSON.parse(zooJsonString);

// console.log("Before change:");
// console.log(zoo1);
// console.log(zoo2);

// console.log("====================After the change===========");
// zoo2.name = 'Brazil Zoo'//it will change
// zoo2.location = 'Brazil'//it will change
// zoo2.animals[2].species='Zebra'//it will NOT change
// zoo2.animals[2].food='Grass and Leaves' //it will NOT change

// console.log(zoo1);
// console.log(zoo2);

//Approach2:structredClone method
let zooCopy = structuredClone(zoo1)
console.log(zoo1);
console.log(zooCopy)
