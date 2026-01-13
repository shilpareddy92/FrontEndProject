let person1 = {
  name: "Adam",
  age: 26,
  country: "Cyria",

   printName: function (location , hobby) {
    console.log(`I am ${this.name} I am from ${location} and I like ${hobby}`);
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
person1.printName("NewYork","swimming");//I am Adam I am from NewYork and I like swimming
person1.printAge(); //I am 26
console.log("===============================");

// apply method is similar to Call untill we dont add parameters
//person1.printName.apply(person2,"india","playing"); /*Error  CreateListFromArrayLike called on non-object*/
person1.printName.apply(person2,["india","playing"]);//I am John I am from india and I like playing
person1.printAge.apply(person2); //I am 25
// this - person2 - person2.name -> John
// this - person2 - person2.age -> 25
console.log("===============================");


person1.printName(); //I am Adam I am from undefined and I like undefined
person1.printAge(); //I am 26

// why array arguments are needed 
//in apply and what good will they do
const numbers = [4 ,5 ,6 ,7 ,8 ,29 , 70]
console.log(Math.max(numbers))//NaN
console.log(Math.max.apply(numbers))//-Infinity


let greatest = Math.max(1,6,8,9,12)
console.log(greatest)//12

/* Calls the function with the specified object as the this value 
and the elements of specified array as the arguments.
*/

let maxNumber=Math.max.apply(null,numbers)
console.log(maxNumber)//70

const numbers1 = [4, 5, 6 , 12 ,45 ,67 ,89 ,67];

function sum(a, b, c , d ,e ,f,g,h) {
  return a +b+c+d+e+f+g+h;
}

function sum1(a, b, c ) {
  return a +b+c;
}

console.log(sum.apply(null, numbers1))//295
console.log(sum1.apply(null, numbers1))//15
