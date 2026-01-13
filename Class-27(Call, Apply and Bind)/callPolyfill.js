Function.prototype.customCall = function (obj) {
  // Write your solution here ========================
  if (typeof this !== "function") {
    throw new Error("not a funcation");
  }
  obj.fn = this;
  const args = [];
  for (let i = 1; i < arguments.length; i++) {
    args.push(arguments[i]);
  }
  const result = obj.fn(...args);
  delete obj.fn;
  return result;
};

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
person1.printAge(); 

person1.printName.customCall(person2)
person1.printAge.customCall(person2);
