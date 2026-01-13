function fetchByPromise(fileName) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve(`content : ${fileName}`);
    }, 100 * Math.random());
  });
}

async function twoSeries(file1, file2, ansArray) {
  let response1 = await fetchByPromise(file1);
  ansArray.push(response1);
  let response2 = await fetchByPromise(file2);
  ansArray.push(response2);
  ansArray.push("All files have been read");
}

let ansArray = [];

twoSeries("file1.txt", "file2.txt", ansArray);
// Wait a little to see the result
setTimeout(() => {
  console.log(ansArray);
}, 300);
console.log(ansArray);
