// function printName(firstName) {
//   console.log(firstName);
//  //printLastName("Vallapureddy")
// }

// function printName(firstName, cb, cb2) {
//   console.log(firstName);
//   cb("vallapureddy");
//   cb2();
// }

// function printName(firstName, cb) {
//   console.log(firstName);
//   cb("vallapureddy");
// }
// you cannot have two functions with the same name — the second printName completely overwrites the first one.

function printName(firstName, cb, cb2) {
  console.log(firstName);

  if (cb) cb("vallapureddy"); // call the first callback if it exists
  if (cb2) cb2();             // call the second callback if it exists
}

function printLastName(lastName) {
  console.log(lastName);
}
function printAge() {
  console.log(24);
}

printName("shilpa", printLastName, printAge);
printName("dwaraka", printLastName);
// printLastName("Vallapureddy")
// printName(4)


