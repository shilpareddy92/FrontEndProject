//All code runs top to bottom, synchronously.
//JS Engine executes this line.Node loads the fs module.Control returns to your script.
const fileSystem = require("fs");

//Added to the Call Stack.Immediately prints:
console.log("start");

// file operations with Promises
/**he JS Engine sees readFile(...).

It does NOT read the file itself.

It hands off the file-reading task to Node's C++ thread pool (libuv).

A Promise object is immediately returned (in PENDING state).

The reading continues in background (asynchronous).
readFilePromise1 → Promise (pending) */
let readFilePromise1 = fileSystem.promises.readFile("file1.txt");

/**JS Engine registers these callbacks:

when readFilePromise1 resolves → run first .then

when that returns another promise → run next .then

and so on

Nothing inside .then() executes yet.

No file is finished reading yet, so they stay waiting. */
readFilePromise1
  .then(function (data) {
    console.log("This is file Data 1 -> " + data);
    return fileSystem.promises.readFile("file2.txt");
  })
  .then(function (data2) {
    console.log("This is file Data 1 -> " + data2);
    return fileSystem.promises.readFile("file7.txt");
  })
  .then(function (data3) {
    console.log("This is file Data 1 -> " + data3);
  })
  .catch(function (error) {
    console.log("erro " + error);
  });
//Added to Call Stack. Printed immediately:
console.log("end");

//advantages:error handling
//Callback Hell(callBack chaining is really difficult)--pyramid of doom
