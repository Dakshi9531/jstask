


// ==========================================
// 1. PURE FUNCTIONS
// ==========================================

function addBook(library, book) {
    return [...library, book];
}

function removeBook(library, id) {
    return library.filter((book) => book.id !== id);
}


// ==========================================
// 2. COMPOSITION
// ==========================================

const pipe = (...fns) => (x) =>
    fns.reduce((acc, fn) => fn(acc), x);

const trim = (title) => title.trim();

const toLower = (title) => title.toLowerCase();

const capitalize = (title) =>
    title[0].toUpperCase() + title.slice(1);

const createBook = (title) => ({
    title: title,
    available: true
});

const processBook = pipe(
    trim,
    toLower,
    capitalize,
    createBook
);


// ==========================================
// 3. SINGLETON
// ==========================================

class LibraryLogger {
    static instance;

    constructor() {
        if (LibraryLogger.instance) {
            return LibraryLogger.instance;
        }

        LibraryLogger.instance = this;
    }

    log(message) {
        console.log("LOG:", message);
    }

    static getInstance() {
        if (!LibraryLogger.instance) {
            LibraryLogger.instance = new LibraryLogger();
        }

        return LibraryLogger.instance;
    }
}

const logger = LibraryLogger.getInstance();


// ==========================================
// 4. OBSERVER
// ==========================================

class EventBus {
    constructor() {
        this.listeners = {};
    }

    subscribe(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }

        this.listeners[event].push(callback);
    }

    publish(event, data) {
        if (!this.listeners[event]) {
            return;
        }

        this.listeners[event].forEach((callback) => {
            callback(data);
        });
    }
}

const eventBus = new EventBus();

eventBus.subscribe("bookBorrowed", (book) => {
    console.log("Library: Book borrowed");
});

eventBus.subscribe("bookBorrowed", (book) => {
    console.log("Email: Borrow confirmation sent");
});

eventBus.subscribe("bookBorrowed", (book) => {
    console.log("Analytics: Borrow event recorded");
});


// ==========================================
// 5. FACTORY
// ==========================================

class StudentMember {
    borrow(book) {
        console.log("Student borrowed:", book.title);
    }
}

class FacultyMember {
    borrow(book) {
        console.log("Faculty borrowed:", book.title);
    }
}

function memberFactory(type) {
    if (type === "student") {
        return new StudentMember();
    }

    if (type === "faculty") {
        return new FacultyMember();
    }

    return null;
}


// ==========================================
// 6. DECORATOR
// ==========================================

function withExecutionTime(fn) {
    return (...args) => {
        const start = Date.now();

        const result = fn(...args);

        const end = Date.now();

        console.log(
            "Execution Time:",
            end - start,
            "ms"
        );

        return result;
    };
}


// ==========================================
// LIBRARY SYSTEM
// ==========================================

let library = [];

library = addBook(library, {
    id: 1,
    title: "JavaScript",
    available: true
});

library = addBook(library, {
    id: 2,
    title: "React",
    available: true
});

console.log("Library:", library);


// Composition

console.log(processBook("   javascript   "));


// Factory

const member = memberFactory("student");


// Borrow book

const borrowBook = withExecutionTime((book) => {
    member.borrow(book);

    eventBus.publish("bookBorrowed", book);

    logger.log("Book borrowed: " + book.title);
});

borrowBook(library[0]);