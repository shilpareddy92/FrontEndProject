//resolve & reject are executors(funcations)
//all assign promise with variables
let promise1 = new Promise(function (resolve, reject) {
  setTimeout(function () {
    let headOrTails = Math.random() >= 0.5;
    if (headOrTails) {
      resolve(" HURRY... We got HEADS and we Winn!!");
    } else {
      reject("OOPS... We got TAILS and we LOSS!!");
    }
  }, 2000);
});

/**Promise { <pending> }  ERR_UNHANDLED_REJECTION*/
//console.log(promise1);

// promise handling
promise1.then(function (output) {
  console.log(output);
}); // works with resolve method

promise1.catch(function (failedOutput) {
  console.log(failedOutput);
}); // works with reject method

promise1.finally(function () {
  console.log("Promise Settled");
});

console.log(promise1);

