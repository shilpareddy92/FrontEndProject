function greet(message) {
  console.log(`${message} I'm ${this.name}`);//[object global]
  //here this pointing to global object
}


let person1 = {
  name: "Mark",
  age: 26,
};

greet("hello"); //hello I'm undefined

//to change the reference of this which is pointing to Global to passed object(person1)
let boundGreet= greet.bind(person1);
console.log(boundGreet)//[Function: bound greet]
//boundGreet()//undefined I'm Mark([object Object])
//boundGreet("HI")//HI I'm Mark([object Object])


let btn = document.querySelector("#print");

btn.addEventListener("click", boundGreet);