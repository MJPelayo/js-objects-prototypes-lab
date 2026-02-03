/* Function Declarations and Expressions - Part 1 */

/* Function Declaration: calculateArea */
function calculateArea(length, width) {
    return length * width;
}

/* Testing calculateArea function */
console.log("Testing calculateArea function:");
console.log(calculateArea(5, 10));  // Output: 50
console.log(calculateArea(7, 3));   // Output: 21
console.log(calculateArea(4, 4));   // Output: 16
console.log(calculateArea(9, 7));   // Output: 63
console.log(calculateArea(6.5, 2)); // Output: 13

/* Function Expression: calculatePerimeter */
const calculatePerimeter = function(length, width) {
    return 2 * (length + width);
};

/* Testing calculatePerimeter function */
console.log("\nTesting calculatePerimeter function:");
console.log(calculatePerimeter(5, 10));  // Output: 30
console.log(calculatePerimeter(7, 3));   // Output: 20
console.log(calculatePerimeter(0, 4));   // Output: 8
console.log(calculatePerimeter(6.5, 2)); // Output: 17
console.log(calculatePerimeter(8.5, 9)); // Output: 35