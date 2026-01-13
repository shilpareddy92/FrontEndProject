let nums = [1, 2, 3, 4, 5];

// write a function to calculate
//squares of these values , new array should be there
function squares(numArray) {
  let result = [];
  for (let num of numArray) {
    result.push(num * num);
  }
  return result;
}

const squraesArr = squares(nums);
console.log(squraesArr);

//Map methods
let squareArr = nums.map((num) => mapsquares(num));

function mapsquares(a) {
  return a * a;
}

console.log(squareArr);


const transactions = [1000, 3000, 4000, 2000, - 898, 3800, - 4500];
const inrtToUsd = 88.12;

// use map method and show the amounts in USD format

let convertedAmounts= transactions.map(function(amount){
    return (amount/inrtToUsd).toFixed(2);
})

console.log(convertedAmounts)
let result = transactions.map(a => (a/inrtToUsd).toFixed(2));
console.log(result)
//we can use map where operations are involved

let value = transactions.every(a => a > 0);
console.log(value)

let number= transactions.find(a => a < 0);
console.log(number)
