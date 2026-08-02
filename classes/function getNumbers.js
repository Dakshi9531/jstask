function getNumbers() {
    return [1,2,3,4,5];
}


const Numbers = getNumbers();

console.log(Numbers);

//Generator
function* numbers() {
    yield 1;
    yield 2;
    yield 3;
    yield 4;
    
}

//generator returns an Iterator
const iterator = numbers();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());


