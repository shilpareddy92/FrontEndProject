let person1 = {
  name: "Adam",
  age: 26,
  country: "Cyria",

  printName: function () {
    console.log(`I am ${this.name} `);
  },

  printCountry: function (gender, hobby) {
    console.log(
      `I am from ${this.country}  and i like ${hobby}  and i am ${gender}`
    );
  },

  printAge: function () {
    console.log(`I am ${this.age}`);
  },
};

let person2 = {
  name: "John",
  age: 25,
};

person1.printName(); //I am Adam
person1.printAge(); //I am 26
person1.printCountry(); //I am from Cyria  and i like undefined  and i am undefined
person1.printCountry("male", "swimming"); //I am from Cyria  and i like swimming  and i am male
console.log("===============================");
// call method
person1.printName.call(person2); //I am John
person1.printAge.call(person2); //I am 25
person1.printCountry.call(person2); //I am from undefined  and i like undefined  and i am undefined
person1.printCountry.call(person2, "female", "Football"); //I am from undefined  and i like Football  and i am female
//call will take method from person1 and pointer of this keyword in method will point to person2
// this - person2 - person2.name -> John
// this - person2 - person2.age -> 25
console.log("===============================");
person1.printName(); //I am Adam
person1.printAge(); //I am 26

/*1.if person2 does not have name attribute then it will be undefined u can comment age and check the same
call methods are */
