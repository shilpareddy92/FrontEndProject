let carPrototype = {
  displayInfo: function () {
    return `This is a ${this.year} ${this.model}`;
  },
};


let personPrototype= {
     displayInfo : function(){
        return `I am  ${this.name} and I am  ${this.age} years old`
    }, 
}

//Creates an object that has the specified prototype or that has null prototype.
let car1 = Object.create(carPrototype);
console.log(car1);
car1.model = "Toyota";
car1.year = 2021;
console.log(car1);
console.log(car1.displayInfo());


let person1 = Object.create(personPrototype)
console.log("====================================================");
console.log(person1);
person1.name = 'Adam'
person1.age = 27
console.log(person1)
console.log(person1.displayInfo())



let test = Object.create(carPrototype)
console.log("====================================================");
console.log(test);
test.name = 'Adam'
test.age = 27
console.log(test)////return { name: 'Adam', age: 27 }//Because these are the only properties actually stored in the object itself.
console.log(test.displayInfo()) //This is a undefined undefined
