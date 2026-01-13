function fetchByPromise(fileName) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve(`content : ${fileName}`);
    }, 100 * Math.random());
  });
}

function twoSeries(file1, file2, ansArray) {
    fetchByPromise(file1)
      .then(function (data) {
        ansArray.push(data);
        return fetchByPromise(file2);
      })
      .then(function (data2) {
        ansArray.push(data2);
        ansArray.push("All files have been read");
      })
      .catch(function (error) {
        console.log("erro " + error);
      });
  }


let ansArray = []

twoSeries("file1.txt","file2.txt",ansArray )
// Wait a little to see the result
setTimeout(() => {
    console.log(ansArray);
}, 300); 
console.log(ansArray);