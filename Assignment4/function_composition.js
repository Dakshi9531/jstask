const pipe = (...fns) => (x) =>
    fns.reduce((acc, fn) => fn(acc), x);

const trim = (name) => name.trim();

const toLower = (name) => name.toLowerCase();

const capitalize = (name) =>
    name[0].toUpperCase() + name.slice(1);

const addStatus = (product) => ({
    name: product,
    status: "Available"
});

const processProduct = pipe(
    trim,
    toLower,
    capitalize,
    addStatus
);

console.log(processProduct(" mobile "));