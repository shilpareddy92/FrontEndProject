// Create a function reverseWords(sentence) that:
//     Takes a string sentence.
//     Returns a new string where the order of words is reversed.
//     Example: "Hello world" → "world Hello".
// Approach: Think of a way to convert the string into an array of words.
 function funcA(input) {
    let words = input.split(" ");
    let reverse = "";
    for (let i = words.length - 1; i >= 0; i--) {
        reverse += words[i];
        if (i !== 0) { // add space only if it's not the last word
            reverse += " ";
        }
    }
    return reverse;
}

var res = funcA("Hello world");
console.log(res); // "world Hello"


function reverseWords(sentence) {
     let words=  sentence.split(" ")
     console.log(words)


     let reversedArr = []

     while(words.length>0){
           reversedArr.push(words.pop())
     }

     return reversedArr.join(" ")


}
  
  console.log(reverseWords("Hello world")); // "world Hello"
  console.log(reverseWords("JavaScript is fun")); // "fun is JavaScript"
  console.log(reverseWords('Scaler Academy'))