const fileSystem = require("fs");

console.log("start");

// fileSystem.readFile("file1.txt", function (err, data) {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("this is file data " + data);
//   }
// });

// file operations with Promises
let readFilePromise1 = fileSystem.promises.readFile("file1.txt");
let readFilePromise2 = fileSystem.promises.readFile("file2.txt");
let readFilePromise3 = fileSystem.promises.readFile("file3.txt");

readFilePromise1
  .then(function (data) {
    console.log("This is file Data 1 -> " + data);
  })
  .catch(function (err) {
    console.log(err);
  });


  readFilePromise2
  .then(function (data) {
    console.log("This is file Data 1 -> " + data);
  })
  .catch(function (err) {
    console.log(err);
  });

  readFilePromise3
  .then(function (data) {
    console.log("This is file Data 1 -> " + data);
  })
  .catch(function (err) {
    console.log(err);
  });

  console.log("end");


