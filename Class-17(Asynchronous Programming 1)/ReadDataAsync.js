//asynchronus file reading example
const fileSystem = require("fs");
console.log("Before");

fileSystem.readFile("file1.txt", (err, data) => {
    if(err){
        console.error("An error ocurred ", err);
        return;
    }
    console.log('This is File 1 data -> ' + data); 
});



fileSystem.readFile("file3.txt", (err, data) => {
    if(err){
        console.error("An error ocurred ", err);
        return;
    }
    console.log('This is File 3 data -> ' + data); 
});

fileSystem.readFile("file2.txt", (err, data) => {
    if(err){
        console.error("An error ocurred ", err);
        return;
    }
    console.log('This is File 2 data -> ' + data); 
});

console.log("After");
//execution order is not maintained for async tasks

