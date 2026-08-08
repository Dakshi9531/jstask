

function withExecutionTime(fn) {
    return (...args) => {
        const start = Date.now();

        const result = fn(...args);

        const end = Date.now();

        console.log("Execution Time:", end - start, "ms");

        return result;
    };
}

function calculateTotal(a, b) {
    return a + b;
}

const decoratedCalculate = withExecutionTime(calculateTotal);

console.log("Result:", decoratedCalculate(100, 200));