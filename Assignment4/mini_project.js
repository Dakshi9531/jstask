// ==========================================
// 1. PURE FUNCTION
// ==========================================

function addItem(order, item) {
    return {
        ...order,
        items: [...order.items, item]
    };
}

function calculateTotal(order) {
    return order.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
}


// ==========================================
// 2. FUNCTION COMPOSITION
// ==========================================

const pipe = (...fns) => (x) =>
    fns.reduce((acc, fn) => fn(acc), x);

const trim = (name) => name.trim();

const toLower = (name) => name.toLowerCase();

const capitalize = (name) =>
    name[0].toUpperCase() + name.slice(1);

const createFood = (name) => ({
    name: name,
    available: true
});

const processFood = pipe(
    trim,
    toLower,
    capitalize,
    createFood
);


// ==========================================
// 3. SINGLETON
// ==========================================

class Logger {
    static instance;

    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }

        Logger.instance = this;
    }

    log(message) {
        console.log("LOG:", message);
    }

    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }

        return Logger.instance;
    }
}

const logger = Logger.getInstance();


// ==========================================
// 4. OBSERVER / PUB-SUB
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

eventBus.subscribe("orderPlaced", (order) => {
    console.log("Restaurant: Preparing order", order.id);
});

eventBus.subscribe("orderPlaced", (order) => {
    console.log("Customer: Order confirmation sent");
});

eventBus.subscribe("orderPlaced", (order) => {
    console.log("Analytics: Order recorded");
});


// ==========================================
// 5. FACTORY
// ==========================================

class UPIPayment {
    pay(amount) {
        console.log("Payment of ₹" + amount + " completed using UPI");
    }
}

class CreditCardPayment {
    pay(amount) {
        console.log("Payment of ₹" + amount + " completed using Credit Card");
    }
}

class CashPayment {
    pay(amount) {
        console.log("Payment of ₹" + amount + " will be collected in Cash");
    }
}

function paymentFactory(type) {
    if (type === "upi") {
        return new UPIPayment();
    }

    if (type === "creditcard") {
        return new CreditCardPayment();
    }

    if (type === "cash") {
        return new CashPayment();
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
// 7. FOOD ORDER
// ==========================================

let order = {
    id: 101,
    customer: "Dakshitha",
    items: []
};


// Add food items using pure function

order = addItem(order, {
    name: "pasta",
    price: 200,
    quantity: 2
});

order = addItem(order, {
    name: "Juice",
    price: 80,
    quantity: 1
});


// Process food name using composition

console.log(processFood("   pasta   "));


// Calculate total

const decoratedCalculateTotal =
    withExecutionTime(calculateTotal);

const total = decoratedCalculateTotal(order);

console.log("Order Total: ₹" + total);


// Logger

logger.log("Order created: " + order.id);


// Payment using Factory

const payment = paymentFactory("upi");

payment.pay(total);


// Publish order event

eventBus.publish("orderPlaced", order);