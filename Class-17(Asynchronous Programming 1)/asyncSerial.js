//serial programming
const fs = require("fs");
console.log("Before");

fs.readFile("file1.txt", cb1);


function cb1(err, data) {
  if (err) {
    console.error("An error occurred:", err);
    return;
  }
  console.log("The File data ->" + data);
  fs.readFile("file2.txt", cb2);
}

function cb2(err, data) {
  if (err) {
    console.error("An error occurred:", err);
    return;
  }
  console.log("The File data ->" + data);
  fs.readFile("file3.txt", cb3);
}

function cb3(err, data) {
  if (err) {
    console.log(err);
    return;
  }
  console.log("The File 3 data ->" + data);
}

console.log("after");
