const fruits = ["Banana" ,"Orange" ,"Apple" ,"Mango"]; // [30 , 45 , 63 , 100]
console.log(fruits)//sort by default works on string or converting  to strings
const numbers = [100 ,30 ,45 ,63];
numbers.sort();
console.log(numbers)//[ 100, 30, 45, 63 ]


// fruits.sort((a,b)=>{

// })


//to seot numbers we need t use comparator

numbers.sort((a,b)=>{
    return a-b;
})
console.log(numbers) //[ 30, 45, 63, 100 ]ascending order
//[30 , 100 , 45 , 63]
//[30,45 , 100 , 63 ]
// [30 , 45 , 63 , 100]

numbers.sort((a,b)=>{
    return b-a;
})
console.log(numbers) //[ 100, 63, 45, 30 ] descending order