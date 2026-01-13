class Pizza {
  //with curly braces the class is initialized
  //it is the function by which instances would be created
  constructor(toppingsPara, sizePara, crustTypePara) {
    this.toppings = toppingsPara;
    this.size = sizePara;
    this.crustType = crustTypePara;
  }

  describe(){
    console.log(
      `A ${this.size} pizza with ${this.toppings.join(", ")} on a ${
        this.crustType
      } crust.`)
  }
  //here this method is distrinuted means
  //the object is borrowing the method from the prototype called PROTOTYPE inheriance
}

let order1 = new Pizza(["cheese", "pepperoni"], "medium", "thin");
let order2 = new Pizza(["cheese", "Onion"], "large", "thick");
let order3 = new Pizza(["Bell peppers", "Zuccini"], "small", "thin");
console.log(order1);
console.log(order2);
console.log(order3);

order1.describe()
order2.describe()

/*Difference between  classes and constctor functions
1.When ever we create a method with The constuctor function, it does not add Prototype inside the function
that means suppport for prototype inheritance is not there with constuctor function, 
all time we have functions attached to objects, where as classes add them to prototype only once*/

let arr1= [1,2,3]
let arr2= [4, 5,56]
console.log(arr1);//here all methods are there in Prototype 
console.log(arr1.concat(5))
console.log(arr2);