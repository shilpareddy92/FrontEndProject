function applyPolyfill(fn, context, args) {
  // Write your solution here ========================
  if (typeof fn !== "function") {
    throw new Error("Not a function");
  }
  context = context || globalThis;
  context.tempFn = fn;
  if (args != null && !Array.isArray(args)) {
    throw new TypeError("CreateListFromArrayLike called on non-object");
  }
  const result = context.tempFn(...(args || []));
  delete context.tempFn;
  return result;
}

function greet(age, city) {
  return `${this.name}, ${age}, ${city}`;
}

const person = { name: "Aman" };

console.log(applyPolyfill(greet, person, [25, "Delhi"]));

console.log(applyPolyfill(greet, person, [25, "Delhi"]));