function checkThis() {
  console.log(this); //Global object
}

//checkThis();

function checkThisAgain() {
  "use strict"; // the placement of use strict should be at top of anything
  console.log(this); //undefined
  // "use strict"; consi
}

//checkThisAgain();

const user = {
  name: "Alice",
  greet: function () {
    setTimeout(function () {
      console.log(this); //Global object
      console.log(this.name); //undefined because its called standalone function
    }, 1000);
  },
};

//user.greet();

const counter = {
  count: 0,
  start: function () {
    setInterval(() => {
      this.count++;
      console.log(this.count);
    }, 1000);
  },
};
counter.start();//working
//arrow function will NOT loss the context for count so it will work

// const counter = {
//   count: 0,
//   start: function () {
//     setInterval(function()  {
//       this.count++;
//       console.log(this.count);
//     }, 1000);
//   },
// };
// counter.start();//NaN
//setInterval goes to async and  this.count++; will  loss the context for count so undefined+1 ->NaN


