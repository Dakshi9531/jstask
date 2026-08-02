console.log("=============PURE function");
function add(a, b) {
    return a+b;
}
console.log(add(2, 3)); //5
console.log(add(2, 3)); //5
console.log(add(2, 3)); //5

console.log("=============IMPURE function");
//Extrenal variable
let count = 0;
//Impure function
//uses external data (count), so output change
function addImpure(a,b) {
    count++;
    return a+b+count;
}
console.log("Calling addImpure(2, 3) multiple times:");
console.log(addImpure(2,3)); //6
console.log(addImpure(2,3)); //7
console.log(addImpure(2,3)); //8

