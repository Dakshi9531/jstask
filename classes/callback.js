setInterval(() => {
    console.log("The customer entered the restaurant...");
}, 1000);

setTimeout(() => {
    console.log("Waiter goes to take Pizza order.");
}, 2000);

Promise.resolve("Pizza Order")
    .then((order) => {
        console.log("Chef received:", order);
        console.log("Order is prepared by chef and given to customer.");
        return "PIZZA is given to customer";
    })
    .then((order) => {
        console.log(order);
        console.log("Bill is Not given");
        throw new Error("Pizza Bill is Not given");
    })
    .catch((err) => {
        console.log("Error:", err.message);
        console.log("Customer Receives the Bill.");
    })
    .finally(() => {
        console.log("Customer leaves the restaurant.");
        console.log("Restaurant process completed.");
    });