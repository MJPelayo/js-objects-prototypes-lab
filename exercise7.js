/* Method Overriding - Part 4 */

/* Base shape object with calculateArea method */
const shape = {
    calculateArea: function() {  // FIXED: Changed from 'area' to 'calculateArea'
        return 0;
    }
};

/* Rectangle overrides calculateArea method */
const rectangle = Object.create(shape);
rectangle.width = 5;
rectangle.height = 4;
rectangle.calculateArea = function() {  // FIXED: Changed from 'area' to 'calculateArea'
    return this.width * this.height;
};

/* Circle overrides calculateArea method */
const circle = Object.create(shape);
circle.radius = 5;
circle.calculateArea = function() {  // FIXED: Changed from 'area' to 'calculateArea'
    return Math.PI * this.radius * this.radius;
};

/* Testing method overriding */
console.log("=== Method Overriding Demonstration ===");
console.log("Base shape area:", shape.calculateArea());      // 0
console.log("Rectangle area:", rectangle.calculateArea());   // 20
console.log("Circle area:", circle.calculateArea().toFixed(2)); // 78.54

console.log("\n=== Checking Method Ownership ===");
console.log("rectangle has own calculateArea:", Object.hasOwn(rectangle, 'calculateArea')); // true
console.log("circle has own calculateArea:", Object.hasOwn(circle, 'calculateArea'));       // true
console.log("Both override the inherited method from shape");