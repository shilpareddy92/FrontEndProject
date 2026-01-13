class Pizza {
  static totalPizza = 0; // static property to keep count
  constructor(toppingsPara, sizePara, crustTypePara) {
    this.toppings = toppingsPara;
    this.size = sizePara;
    this.crustType = crustTypePara;
    Pizza.totalPizza++;
  }

  static printTotalPizzas() {
    console.log(`Total Pizza ${Pizza.totalPizza}`);
  }

  describe() {
    return `A ${this.size} pizza with ${this.toppings.join(", ")} on a ${
      this.crustType
    } crust.`;
  }
  //here this method is distrinuted means
  //the object is borrowing the method from the prototype called PROTOTYPE inheriance
}

let order1 = new Pizza(["cheese", "pepperoni"], "medium", "thin");
let order2 = new Pizza(["cheese", "Onion"], "large", "thick");
let order3 = new Pizza(["Bell peppers", "Zuccini"], "small", "thin");
// console.log(order1);
// console.log(order2);
// console.log(order3);

// order1.describe();
// order2.describe();

class stuffedPizza extends Pizza {
  constructor(toppingsPara, sizePara, crustTypePara, stuffingPara) {
    //we can directly use them with out
    // this.toppings = toppingsPara;
    // this.size = sizePara;
    // this.crustType = crustTypePara;
    // this.stuffing= stuffingPara
    super(toppingsPara, sizePara, crustTypePara); //super class
    this.stuffing = stuffingPara;
  }

  describeStuffing() {
    return `${this.stuffing}`;
  }
  describeStuffedPizza() {
    let desc = super.describe(); // description
    let stuffing = this.describeStuffing(); // stuffing
    console.log(desc + " with Stuffing " + stuffing);
  }
}

let order4 = new stuffedPizza(
  ["Garlic onions", "Zuccini"],
  "extra large",
  "thick",
  "fish"
);

// console.log(order4);
// console.log(order4.describe());
// order4.describeStuffedPizza();

console.log(Pizza.totalPizza);
Pizza.printTotalPizzas();
