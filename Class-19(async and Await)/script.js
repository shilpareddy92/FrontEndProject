
function getData() {
  //   console.log("this is your data");
  return "This is your data ";
}
let data = getData();

console.log(data);

let promise1 = new Promise(function(resolve, reject){
    resolve("this is resolved data")


})
//async function always deal with Promise
async function getData1() {
  //   console.log("this is your data");
  return "This is your data ";//returning as promise Promise { 'This is your data ' }
}

let data1 = getData1();
console.log(data1); ///Always Async return a PROMISE Promise {<fulfilled>: 'This is your data '}

async function getData2() {
  return promise1;//if the return value is promise then also promise is returned 
}

let dataPromise = getData2();
console.log(dataPromise); ///Always Async return a PROMISE

// Promise {<pending>}
//     [[Prototype]]: Promisecatch: 
//     ƒ catch()constructor: 
//     ƒ Promise()finally: ƒ finally()then: ƒ then()Symbol(Symbol.toStringTag):
//      "Promise"[[Prototype]]: Object[[PromiseState]]: 
//      "fulfilled"[[PromiseResult]]: "this is resolved data"


dataPromise.then((data)=>{
    console.log(data)//as we reoslved we are receving data not promise
})