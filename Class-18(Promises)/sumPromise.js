function promiseSum(a, b) {
   let promise1 = new Promise(function(resolve,reject){
       if(a> 0 & b>0){
           let result= a+b;
           resolve(result);
       }
       else{
           reject("Both numbers must be positive")
       }
   })
  .then(function(output){
       console.log(output)
   }).catch(function(error){
    console.log(error)
   })

   return promise1;
}

promiseSum(3, 5)
