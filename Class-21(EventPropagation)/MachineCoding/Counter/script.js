let incrementBtn = document.getElementById('add')
let decrementBtn = document.getElementById('subtract')
let resetBtn = document.getElementById('reset')
let incrementInput = document.getElementById('increment')
let numberSpan = document.querySelector("#number");

incrementBtn.addEventListener("click", function(){
// console.log(numberSpan.innerText);
// console.log(incrementInput.value);

 let newValue = parseInt(numberSpan.innerText)+parseInt(incrementInput.value)
 numberSpan.innerText =newValue

});


decrementBtn.addEventListener("click", function(){
// console.log(numberSpan.innerText);
// console.log(incrementInput.value);

 let newValue = parseInt(numberSpan.innerText)-parseInt(incrementInput.value)
//  if(newValue<0) {
//     numberSpan.innerText =0;
//     return;   // stop so it doesn’t overwrite the 0
//  }
 numberSpan.innerText =newValue
});


resetBtn.addEventListener("click", function(){
numberSpan.innerText =0;
incrementInput.value=1;
})

