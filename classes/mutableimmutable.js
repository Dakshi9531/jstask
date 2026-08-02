console.log("===Mutable Example ====");
let fruits1 = ["Apple", "Banana"];
console.log("Before:", fruits1);

//modify the original array
fruits1.push("orange");
console.log("After :", fruits1);
console.log("\n==== Immutable Example ====");
let fruits2 = ["Apple", "Banana"];
console.log("original1:", fruits2);

//creates a new array without changing the original
let newFruits = [...fruits2, "orange"];
console.log("Original :", fruits2);