function fetchByCb(fileName, cb) {
  setTimeout(function () {
    cb(`content : ${fileName}`);
  }, 100 * Math.random());
}
function twoSeries(file1, file2, ansArray) {
  function cb1(content) {
    ansArray.push(content);
    fetchByCb(file2, cb2); //Then it starts reading file2
  }
  function cb2(content) {
    ansArray.push(content);
    ansArray.push("All files have been read");
  }
  fetchByCb(file1, cb1); //When cb1 runs, it receives the content of file1.
}

let ansArray = []

twoSeries("file1.txt","file2.txt",ansArray )
// Wait a little to see the result
setTimeout(() => {
    console.log(ansArray);
}, 500); 
console.log(ansArray);