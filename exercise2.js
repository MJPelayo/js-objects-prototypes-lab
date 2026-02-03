/* Arrow Functions with Array Methods - Part 2 */

const numbers = [1, 2, 3, 4, 5];

/* Square each number using map() with arrow function */
const squared = numbers.map(num => num * num);
console.log("Squared numbers:", squared); // Output: [1, 4, 9, 16, 25]

/* Filter even numbers using filter() with arrow function */
const evens = numbers.filter(num => num % 2 === 0);
console.log("Even numbers:", evens); // Output: [2, 4]

/* Calculate sum using reduce() with arrow function */
const sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum of all numbers:", sum); // Output: 15