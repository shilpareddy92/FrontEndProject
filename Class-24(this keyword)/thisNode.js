

// 1. this in global
//by default we have non strict mode
console.log(this); // empty object

// 2. this in function

function test() {
  console.log(this) // it is a global object of Node js -> <ref *1> Object [global] {
}
//test();

// 3. This inside an Object's function
var obj = {
    name : 'Adam',
    age : 26,
    //console.log(this)// NOT allowed
    fn:function(){
        console.log(this)
        //console.log(this.name)
    }
}

obj.fn();//{ name: 'Adam', age: 26, fn: [Function: fn] } object itself

// 4th nested funcation in object

var obj2= {
    name : 'Adam',
    age : 26,
    fn:function(){
        return function nestedfn(){
            console.log(this)
        }
    }
}

obj2.fn()();
//case 4 another example

// var obj3= {
//     name : 'Adam',
//     age : 26,
//     fn:function(){
//         let nestedfn = function nestedfn(){
//             console.log(this)
//         }
//         return nestedfn
//     }
// }
// let fn2 = obj2.fn(); // nestedFn
// fn2(); // global object

//In case 2 and case 4 we have same output global object?

//because in case 4 runs nestedfn() as a stand-alone function, not as a method of obj2
//In non-strict mode → this = global object

