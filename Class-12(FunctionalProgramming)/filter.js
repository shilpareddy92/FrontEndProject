// Find out all the even numbers from this array

let numsArr = [1, 2, 5, 4, 7, 8, 10, 42, 57, 78];

function evennumbers(numberArray) {
  let result = [];
  for (let num of numberArray) {
    if (num % 2 == 0) result.push(num);
  }
  return result;
}

let evenResullArray = evennumbers(numsArr);
console.log(evenResullArray)

let evenNumberFilter = numsArr.filter(a=>a% 2 ==0);
console.log(evenNumberFilter)
let evenNumberFunction = numsArr.filter(function(a){
    return a% 2 ==0;
})
console.log(evenNumberFunction)

let oddNumberFilter = numsArr.filter(a=>a% 2 !=0);
console.log(oddNumberFilter)
//we can use filter where conditions are involved

