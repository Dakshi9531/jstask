const fruits1 = Promise.resolve("Apple");
const fruits2 = Promise.resolve("Banana");
const fruits3 = Promise.resolve("Orange");
const fruits4 = Promise.resolve("Mango");

Promise.all([fruits1, fruits2, fruits3, fruits4])
    .then((result) => {
        console.log("Promise.all:", result);
        return result; // pass data to the next callback
    })
    .then((fruits) => {
        console.log("Promise.any:", fruits);
    })
    .catch((error) => {
        console.log("Error:", error.message);
    })
    .finally(() => {
        console.log("Successfully all fruits are declared");
    });