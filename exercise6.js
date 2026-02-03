/* Multi-Level Prototype Chain - Part 4 */

/* Level 1: Person object */
const person = {
    species: 'Human',
    breathe() {
        return 'Breathing...';
    }
};

/* Level 2: Employee inherits from Person */
const employee = Object.create(person);
employee.company = 'Tech Corp';
employee.position = 'Developer';

/* Level 3: Manager inherits from Employee */
const manager = Object.create(employee);
manager.department = 'Engineering';
manager.team = [];
manager.addTeamMember = function(member) {
    this.team.push(member);
    console.log(`Added ${member} to team`);
};

/* Testing multi-level inheritance */
console.log("=== Testing Own Properties ===");
console.log("manager has own 'department':", Object.hasOwn(manager, 'department')); // true
console.log("manager has own 'company':", Object.hasOwn(manager, 'company'));      // false
console.log("manager has own 'species':", Object.hasOwn(manager, 'species'));      // false

console.log("\n=== Accessing Inherited Properties ===");
console.log("manager.species:", manager.species);    // Human (from person)
console.log("manager.breathe():", manager.breathe()); // Breathing... (from person)
console.log("manager.position:", manager.position);  // Developer (from employee)
console.log("manager.company:", manager.company);    // Tech Corp (from employee)

console.log("\n=== Testing Manager Functionality ===");
manager.addTeamMember('Alice');
manager.addTeamMember('Bob');
console.log("Team members:", manager.team); // ['Alice', 'Bob']

console.log("\n=== Prototype Chain ===");
console.log("manager → employee → person → Object.prototype → null");