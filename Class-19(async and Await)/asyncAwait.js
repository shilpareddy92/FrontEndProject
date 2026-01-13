// let promise1 = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     resolve("promise1 is resolved ");
//   }, 5000);
// });

// function resolvePromise() {
//   promise1.then((res) => {
//     console.log(res);
//   });
//   console.log("scalar");
// }

// resolvePromise();// Promise with then
// //scalar
////promise1 is resolved 

const p1 = new Promise(function (resolve, reject) {
  setTimeout(function () {
    resolve("This is resolved data p1");
  }, 30000);//5000
});


const p2 = new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve("This is resolved data p2");
    }, 40000);//10000
  });
async function handlePromise(){
    //to resolve any promose using async we have keyword "Await"
    //await keyword need always async keyword
    console.log('Hellllo')
    let data = await p1//js will suspend the respective method
    console.log('Scaler from handlePromise')
    console.log(data)
}


/**output: Hellllo after 5 seconds we get below lines(entire data)
Scaler
This is resolved data */

function printBye(){
   console.log('I am Byee')
}

async function printBye1(){
   console.log('I am Async Byee')
   let data2= await p2
   console.log('Scaler from printBye1')
   console.log(data2)
}

handlePromise()//async await
printBye()
printBye1()
/*execution js is single threaded 
1.handlePromise() =call stack
2.will print Hello
3.when it encounters AWait the particlar handlePromise method is SUSPENDED(removed from call stack)
4.next functon will add to Call stack printBye()
5.will print I am Byee
6.next functon will add to Call stack printBye1()
7.will print I am Async Byee
8.when it encounters AWait the particlar printBye1 method is SUSPENDED(removed from call stack)
9.After the time elapsed  printBye1() will add to call stack and data is printed
10.After the time elapsed  handlePromise() will add to call stack and data is printed
*/ 