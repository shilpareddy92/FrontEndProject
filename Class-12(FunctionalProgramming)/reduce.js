// Reduce metod returns a single value

// Sum of all numbers or product of all numbers

let cartPrices = [1, 2, 3, 4, 5];

function sumOfnumber(numArray){
    let sum =0;// accumulator
    for(let num of numArray ){
        sum +=num;
    }
    return sum;
}

console.log(sumOfnumber(cartPrices));
console.log(sumOfnumber([1,2,3]));
let finalSum = cartPrices.reduce(function(sum, value){
    return sum +=value;
},0)
//0 means assining sum= 0;
console.log(finalSum);

console.log([10,9,6].reduce((sum,value)=>sum+value,0));
console.log([10,9,6].reduce((sum,value)=>sum+value));
