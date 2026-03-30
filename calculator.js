// Global scope — accessible anywhere
const unit = "sq ft";

// Arrow function — concise body (no braces, no return keyword)
const calculateArea = (length, width) => `${length * width} ${unit}`;

// Call the function and capture results
let area1 = calculateArea(10, 5);
let area2 = calculateArea(7, 3);

console.log(area1); // "50 sq ft"
console.log(area2); // "21 sq ft"

// console.log(result); ← ERROR: result is not defined here
// 'result' only exists inside the function's local scope