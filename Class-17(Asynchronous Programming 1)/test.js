console.log("Start");

function test() {
  console.log("i am the test function");
}
function sayHello() {
    for(let i=0;i<10000000000;i++){

    }
  console.log("Hello");
} // 7-8

function sayBye() {
  console.log("Bye");
}

// test();
// sayHello(); //synschronously
// sayBye();

console.log("Start");

function test() {
  console.log("i am the test function");
}
function sayHello() {
    for(let i=0;i<10000000000;i++){

    }
  console.log("Hello");
} // 7-8

function sayBye() {
  console.log("Bye");
}

// test();
// sayHello(); //synschronously
// sayBye();

test();
setTimeout(sayHello, 2000); // asynchronously
sayBye();

// setTimeout(sayBye, 3000);
// sayHello() synschronously

console.log("End");



console.log("Start");

function test() {
  console.log("i am the test function");
}
function sayHello() {
    // for(let i=0;i<10000000000;i++){

    // }
  console.log("Hello");
} // 7-8

function sayBye() {
  console.log("Bye");
}

// test();
// sayHello(); //synschronously
// sayBye();

// test();
// setTimeout(sayHello, 2000); // asynchronously
// sayBye();


test();
setTimeout(sayBye, 3000);
setTimeout(sayHello, 2000) ;

console.log("End");
