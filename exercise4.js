/* Dynamic Property Access - Part 3 */

const book = {
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    year: 2008,
    isbn: "978-0596517748"
};

/* Function to display any property of an object */
function displayProperty(obj, propertyName) {
    console.log(`${propertyName}:`, obj[propertyName]);
}

/* Function to update any property of an object */
function updateProperty(obj, propertyName, newValue) {
    obj[propertyName] = newValue;
    console.log(`Updated ${propertyName} to: ${newValue}`);
}

/* Testing dynamic property access */
displayProperty(book, "title"); // Output: title: JavaScript: The Good Parts
updateProperty(book, "year", 2024);
displayProperty(book, "year"); // Output: year: 2024
displayProperty(book, "author"); // Output: author: Douglas Crockford