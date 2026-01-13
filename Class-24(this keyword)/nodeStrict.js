'use strict'
// 1. global output

 console.log(this)//{}

 // 2. function 

function test(){
    console.log(this)//undefined
}

test()

//if u dont provide the context i dont give u any value 
//If a function is called as a plain function, and not as an object’s method,
//then this must stay undefined.
//auto-assign this = global object is NOT happening here

// 3 . fn inside an object here we have context

let obj= {
    name :'Adam',
    fn : function(){
     console.log(this)
    }
}

obj.fn()//object itself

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

obj2.fn()(); //we dont have context

// 5 fn inside an nested object

let obj3 = {
    name : 'Steve',
    address : {
     city : 'Mumbai',
     fn : function(){
        console.log(this)
     }
    }
}

obj3.address.fn()//{ city: 'Mumbai', fn: [Function: fn] }


