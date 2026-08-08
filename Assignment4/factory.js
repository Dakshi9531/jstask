

class CreditCardPayment {
    pay(amount) {
        console.log("Paid ₹" + amount + " using Credit Card");
    }
}

class UPIPayment {
    pay(amount) {
        console.log("Paid ₹" + amount + " using UPI");
    }
}

class CashPayment {
    pay(amount) {
        console.log("Paid ₹" + amount + " using Cash");
    }
}

function paymentFactory(type) {
    if (type === "creditcard") {
        return new CreditCardPayment();
    }

    if (type === "upi") {
        return new UPIPayment();
    }

    if (type === "cash") {
        return new CashPayment();
    }

    return null;
}

const payment1 = paymentFactory("creditcard");
payment1.pay(800);

const payment2 = paymentFactory("upi");
payment2.pay(650);

const payment3 = paymentFactory("cash");
payment3.pay(200);