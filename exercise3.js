/* Creating and Modifying Object Literals - Part 3 */

const student = {
    firstName: "Anya",
    lastName: "Andrews",
    studentId: 2019120080,
    courses: [],
    
    /* Method to get full name */
    getFullName() {
        return this.firstName + " " + this.lastName;
    },
    
    /* Method to enroll in a course */
    enrollCourse(courseName) {
        this.courses.push(courseName);
        console.log(`Enrolled in: ${courseName}`);
    },
    
    /* Method to get course count */
    getCourseCount() {
        return this.courses.length;
    }
};

/* Testing student object methods */
console.log("Full Name:", student.getFullName()); // Output: Anya Andrews

student.enrollCourse("CMPS2212");
student.enrollCourse("MATH2201");

console.log("Number of courses:", student.getCourseCount()); // Output: 2
console.log("Courses:", student.courses); // Output: ["CMPS2212", "MATH2201"]