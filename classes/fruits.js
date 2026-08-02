const fruit1 = Promise.resolve('apple');
const fruit2 = Promise.resolve('banana');
const fruit3 = Promise.resolve('orange');

Promise.all([fruit1, fruit2, fruit3])
    .then((fruits) => {
    console.log('Fruits:', fruits);
    throw new Error('Error occurred while processing fruits');
    })
    .catch((error) => {
    console.error('Error:', error.message);
    })


Promise.allSettled([fruit1, fruit2, fruit3])
    .then((results) => {
    console.log('Results:', results)
    });

const fast = new Promise((resolve) => {
    setTimeout(() => resolve('fast promise resolved'), 1000);
    });
const slow = new Promise((resolve) => {
    setTimeout(() => resolve('slow promise resolved'), 3000);
});

Promise.race([fast, slow])
    .then((result) => {
    console.log('Race result:', result);
    })