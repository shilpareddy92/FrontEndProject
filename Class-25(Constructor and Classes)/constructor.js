// pizza constructor

//rule 1: call constructor functions should always start with capital letter

function Pizza(toppingsPara, sizePara, crustTypePara) {
  //console.log(this) //- {}  this keyword is pointing to empty object Pizza {}
  //inside  this key word we can adny property to Object
  this.toppings = toppingsPara
  this.size= sizePara;
  this.crustType =crustTypePara;

  this.describe =function (){
    console.log(
      `A ${this.size} pizza with ${this.toppings.join(", ")} on a ${
        this.crustType
      } crust.`)
  }
  //here we are repeating describe for each object vioalting DRY principle


}

//the job of new keyword is it will initializes the this keyword to an empty object
var order1 = new Pizza(["cheese", "pepperoni","tomatoes"], "medium", "thin");
let order2 = new Pizza(["tomatoes", "Onion","jalapenos","chicken"], "large" , 'thick');
let order3 = new Pizza(["Bell peppers", "Zuccini"], "small" , 'thin');
console.log(order1)
console.log(order2)
console.log(order3)

//order1.describe()//A medium pizza with cheese, pepperoni, tomtoes on a thin crust.
//console.log(order1.describe())//undefined
//You're seeing undefined because of what console.log() does with a function that does not return anything.
//with constuctor the inheritance is pretty complex so better approach is Class
//Actually there are no Classes they are just syntactical sugars


