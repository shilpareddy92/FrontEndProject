function Car(modelPara, yearPara, colorPara) {
  //this refer to object
  this.model = modelPara;
  this.year = yearPara;
  this.color = colorPara;
    this.displayInfo =function(){
       console.log(`This is a ${this.color} ${this.year} `);
       //this will create function in each and every object to avoid this we will funcation in protoptype
       }
}


Car.prototype.displayInfo = function () {
  console.log(`This is a ${this.color}  `);
}; 
Car.prototype.__proto__.displayInfo = function () {
  console.log(`This is a ${this.color} ${this.year} ${this.model} `);
}; 

let car1 = new Car("Toyota Camry", 2020, "gold");
console.log(car1); //here we get constructor level prototype  and object level prototype
car1.displayInfo()//This is a gold //follows nearest funcation will execurte

//prototype inheritance   inside contructor =>constructor prototype=> object prototype
//instance relationship instances can borrow methods from the constructor object