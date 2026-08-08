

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
    console.log("Inventory: Updating stock for", order);
});

eventBus.subscribe("orderPlaced", (order) => {
    console.log("Email: Sending order confirmation for", order);
});

eventBus.subscribe("orderPlaced", (order) => {
    console.log("Analytics: Recording order", order);
});

eventBus.publish("orderPlaced", "Order #101");