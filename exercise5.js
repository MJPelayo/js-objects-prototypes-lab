/* Basic Prototype Chain - Part 4 */

/* Base vehicle object */
const vehicle = {
    wheels: 4,
    describe() {
        return `This vehicle has ${this.wheels} wheels.`;
    }
};

/* Create car that inherits from vehicle */
const car = Object.create(vehicle);
car.make = 'Toyota';
car.model = 'Camry';
car.year = 2024;

/* Testing prototype chain */
console.log("Car's own properties:");
console.log("Has own 'make':", Object.hasOwn(car, 'make'));   // true
console.log("Has own 'wheels':", Object.hasOwn(car, 'wheels')); // false

console.log("\nAccessing inherited properties:");
console.log("car.wheels:", car.wheels);    // 4 (inherited from vehicle)
console.log("car.describe():", car.describe()); // Method from vehicle

console.log("\nComplete car object:", {
    make: car.make,
    model: car.model,
    year: car.year,
    wheels: car.wheels
});