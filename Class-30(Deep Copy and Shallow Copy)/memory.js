/**
 * there are two types of datatypes in JS
 * 1.Primitive-Number,String,Boolean, undefined,null,symbols
 * 2.Reference(Non-primitive)-objects, Arrays, functions
 * The major difference between them is How dataypes are allocated In memory
 *
 */

let numOne = 50;
let numTwo = 100;

console.log(numOne); // 50
console.log(numTwo); // 100

numTwo = numOne;
numOne = 200;
console.log("=====After change========");
console.log(numOne); // 200
console.log(numTwo); // 50

// const one =50;
// const two =100;
// one =two; Assignment to constant variable. where as for Reference types its ALLOWED

let obj1 = {
  name: "John",
  age: 25,
};

let obj2 = obj1;
console.log(obj1);
console.log(obj2);

console.log("=====After change========");
obj2.name = "Adam";
console.log(obj1);
console.log(obj2);


/**
 * Primitive Datatypes are stored directly in stack
 * For primitive types, separate memory is allocated for each variable
 */

/**
 * Reference Datatypes: actual objects are stored in Heap and its address will store in Stack
 * here const obj2 = obj1 both objects pointing to same address
 * like obj1 point to address1 and obj2 alos pint to same address
 * IMP:though we make variables as CONST for these, still they area llowed to change the References
 * because we are just changing on data, NOT Changing the Reference(Stack data is NOT AT ALL changing)
 * Const will check only stack data
 */

let nums1 = [1, 2, 3, 4, 5];
let nums2 = nums1;

console.log(nums1);
console.log(nums2);

console.log("=====After change========");
nums1.push(8);
nums2.push(100);

console.log(nums1);
console.log(nums2);
