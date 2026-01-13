function timeoutPromise(delay) {
  let promise1 = new Promise(function (resolve) {
    setTimeout(function () {
      resolve(`Promise resolved after ${delay} milliseconds`);
    }, delay);
  });

  return promise1;
}


timeoutPromise(1000).then(function(output){
    console.log(output)
});
timeoutPromise(1000).catch(function(output){
    console.log(output)
});
