//Case 1
console.log("==============CASE1==========================");
const user = {
  name: "Alice",
  greet: function() {
    console.log("Hello, my name is " + this.name);
  },
};

 user.greet(); // Hello , my name is Alice
console.log("==============CASE2==========================");
//Case 2
const user2 = {
  name: "John",
  greet: function () {
    console.log("Hello, my name is " + this);//Hello, my name is [object global]
    console.log("Hello, my name is " + this.name);//Hello, my name is undefined
  },
};

const greetFn = user2.greet;//Hello, my name is undefined
greetFn();//refer to global and  could not find name attribute
console.log("==============CASE3==========================");
//case 3
const user1 = {
  name: "Alice",
  greet: () =>{//arrow function
    console.log("Hello, my name is " + this);//Hello, my name is [object Object]
    console.log("Hello, my name is " + this.name);//Hello, my name is undefined
  },
};

 user1.greet(); 


 const user3 = {
  name: "Alice",
  hobbies: ["reading", "coding"],
  showHobbies:function() {
    this.hobbies.forEach((hobby) => {
      console.log(this.name + " likes " + hobby);
    });
  },
};

user3.showHobbies();
/**Alice likes reading
Alice likes coding */
//For Arrow function Cannot read properties of undefined (reading 'forEach')
//When we have to deal with "this" Keyword then always go for normal functions
//"this" Keyword  does not bind with an object(user3) inside a method when we use Arrow function