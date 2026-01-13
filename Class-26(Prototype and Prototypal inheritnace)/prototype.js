function Car(modelPara, yearPara, colorPara) {
  //this refer to object
  this.model = modelPara;
  this.year = yearPara;
  this.color = colorPara;
  //   this.displayInfo =function(){
  //      console.log(`This is a ${this.color} ${this.year} ${this.model} `);
  //      this will create function in each and every object to avoid this we will funcation in protoptype
  //      }
}

//to insert the function inside the constrcutor prototype
// to add a shared method to the Car constructor's prototype
//here we get constructor level prototype
Car.prototype.displayInfo = function () {
  console.log(`This is a ${this.color} ${this.year} ${this.model} `);
}; //now we have this method in prototype->constructor

let car1 = new Car("Toyota Camry", 2020, "gold");
console.log(car1); //here we get constructor level prototype  and object level prototype
//car1.displayInfo()

// let car3 = new Car("BMW x6", 2022, "grey");
// console.log(car3);
// car3.displayInfo()

// let car4 = new Car("Honda city", 2029, "white");
// console.log(car4);
// car4.displayInfo()

let car2 = {
  model: "Lexus",
  year: 2021,
  color: "Black",
};
console.log(car2); //here we get only object level prototype

//here we go object level prototype

Car.prototype.__proto__.displayInfo = function () {
  console.log(`This is a ${this.color}  ${this.year} ${this.model} `);
}; //displayInfo under object prototype not recommnded

//Why NOT recommended
let iceCream = {
  name: "Baskin Robbins",
  flavour: "Vanilla",
  price: "100rs",
};

console.log(iceCream);

iceCream.displayInfo();//This is a undefined  undefined undefined 
//This  displayInfo is avaiable for all objects we designed displayInfo only for Car
//its NOT GOOD PRACTICE(allowed in strict and non strict)

// iceCream.test();prototype.js:57 Uncaught TypeError: iceCream.test is not a function
//     at prototype.js:57:10