/* Library Management System with Bonus - Part 4 */

/* Base library object */
const library = {
    name: "City Library",
    books: [],
    
    /* Add a book to the library */
    addBook: function(title, author, isbn) {
        const newBook = {
            title: title,
            author: author,
            isbn: isbn,
        };
        this.books.push(newBook);
        console.log(`✓ Book "${title}" added to ${this.name}`);
    },
    
    /* Find a book by title */
    findBookByTitle: function(title) {
        const book = this.books.find(book => book.title === title);
        return book || null;
    },
    
    /* List all books in the library */
    listAllBooks: function() {
        if (this.books.length === 0) {
            console.log("No books in the library.");
            return;
        }
        console.log(`\n=== All Books in ${this.name} ===`);
        this.books.forEach(book => {
            console.log(`- "${book.title}" by ${book.author} (ISBN: ${book.isbn})`);
        });
    },
    
    /* === BONUS: Search books by author using arrow function with filter() === */
    findBooksByAuthor: function(author) {
        // Using arrow function with filter() as required for bonus
        const authorBooks = this.books.filter(book => {
            return book.author.toLowerCase() === author.toLowerCase();
        });
        
        if (authorBooks.length === 0) {
            console.log(`No books found by author: ${author}`);
            return [];
        }
        
        console.log(`\n=== Books by ${author} ===`);
        authorBooks.forEach(book => {
            console.log(`- "${book.title}" (ISBN: ${book.isbn})`);
        });
        
        return authorBooks;
    }
};

/* University library inherits from base library */
const universityLibrary = Object.create(library);
universityLibrary.name = "University Library"; // Override name
universityLibrary.courses = [];

/* Add course-specific book method */
universityLibrary.addCourseBook = function(courseName, title, author, isbn) {
    this.courses.push(courseName);
    this.addBook(title, author, isbn);
    console.log(`  Assigned to course: ${courseName}`);
};

/* ===== DEMONSTRATION ===== */
console.log("=== LIBRARY MANAGEMENT SYSTEM ===\n");

// Test base library
console.log("1. Testing Base Library:");
library.addBook("The Great Gatsby", "F. Scott Fitzgerald", "9780743273565");
library.addBook("1984", "George Orwell", "9780451524935");
library.addBook("Animal Farm", "George Orwell", "9780451526342");
library.addBook("To Kill a Mockingbird", "Harper Lee", "9780446310789");

library.listAllBooks();

console.log("\n2. Finding Book by Title:");
const foundBook = library.findBookByTitle("1984");
console.log(foundBook ? `Found: "${foundBook.title}"` : "Book not found");

console.log("\n3. === BONUS: Finding Books by Author ===");
library.findBooksByAuthor("George Orwell");
library.findBooksByAuthor("F. Scott Fitzgerald");

console.log("\n4. Testing University Library (Inheritance):");
universityLibrary.addCourseBook("Computer Science 101", 
    "Introduction to Algorithms", 
    "Thomas H. Cormen", 
    "9780262033848");
    
universityLibrary.addCourseBook("English Literature", 
    "Pride and Prejudice", 
    "Jane Austen", 
    "9780141439518");

universityLibrary.listAllBooks();

console.log("\n5. === BONUS: Search in Inherited Library ===");
universityLibrary.findBooksByAuthor("Jane Austen");

console.log("\n6. Demonstrating Inheritance:");
console.log("universityLibrary inherits from library:", 
    Object.getPrototypeOf(universityLibrary) === library);
console.log("universityLibrary has addBook method:", 
    typeof universityLibrary.addBook !== 'undefined');
console.log("universityLibrary has bonus findBooksByAuthor method:", 
    typeof universityLibrary.findBooksByAuthor !== 'undefined');