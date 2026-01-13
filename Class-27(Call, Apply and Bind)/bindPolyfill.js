Function.prototype.customBind = function (obj) {
  // Write your solution here ========================
  if (typeof this !== "function") {
    throw new TypeError(this+"cannot be bound as its not callable");
  }

  obj.fn = this;
  const funargs = [];
  for (let i = 1; i < arguments.length; i++) {
    funargs.push(arguments[i]);
  }
  return function(...newArgs){
    return obj.fn(funargs,newArgs)
  }

};