

const cart = [
    { id: 1, name: "Book", quantity: 2, price: 200 },
    { id: 2, name: "Pen", quantity: 4, price: 60 }
];

// Add Item
function addItem(cart, item) {
    return [...cart, item];
}

// Remove Item
function removeItem(cart, id) {
    return cart.filter((item) => item.id !== id);
}

// Update Quantity
function updateQuantity(cart, id, quantity) {
    return cart.map((item) =>
        item.id === id
            ? { ...item, quantity: quantity }
            : item
    );
}

// Original cart
console.log("Original Cart:");
console.log(cart);

// Add item
const cartAfterAdd = addItem(cart, {
    id: 3,
    name: "Notebook",
    quantity: 1,
    price: 100
});

console.log("After Adding Item:");
console.log(cartAfterAdd);

// Remove item
const cartAfterRemove = removeItem(cart, 1);

console.log("After Removing Item:");
console.log(cartAfterRemove);

// Update quantity
const cartAfterUpdate = updateQuantity(cart, 2, 10);

console.log("After Updating Quantity:");
console.log(cartAfterUpdate);

// Check original cart is unchanged
console.log("Original Cart After All Operations:");
console.log(cart);