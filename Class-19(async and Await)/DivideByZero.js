function divide(a, b) {
  if (b == 0) {
    throw new Error("Division by zero is not allowed.");
  }
  const result = a / b;
  return result;
}

try {
  const result = divide(10, 2);
  console.log("Result:", result); // Should print "Result: 5"
} catch (error) {
  console.error("An error occurred:", error.message);
}
