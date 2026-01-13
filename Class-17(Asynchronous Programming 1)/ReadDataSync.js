//file system -> used to play with files on your machine. read, write , move , copy , delete .
const fileSystem = require("fs");

console.log("Before");

let data = fileSystem.readFileSync("file1.txt");
console.log("This is File 1 data -> " + data);



data = fileSystem.readFileSync("file2.txt");
console.log("This is File 2 data -> " + data);


data = fileSystem.readFileSync("file3.txt");
console.log("This is File 3 data -> " + data);

console.log("After");

//this is an example of synchronous execution, it blocks the execution thread until the file is read completely. 