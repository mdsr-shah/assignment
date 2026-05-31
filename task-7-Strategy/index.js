// Task 7 — Strategy Pattern

const CreditCardStrategy = {
    pay(amount) {
        console.log(`Paid $${amount} using Credit Card`);
    }
};

const PayPalStrategy = {
    pay(amount) {
        console.log(`Paid $${amount} using PayPal`);
    }
};

const CryptoStrategy = {
    pay(amount) {
        console.log(`Paid $${amount} using Crypto`);
    }
};

class PaymentContext {

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    pay(amount) {
        this.strategy.pay(amount);
    }
}

const payment = new PaymentContext();

payment.setStrategy(CreditCardStrategy);
payment.pay(100);

payment.setStrategy(PayPalStrategy);
payment.pay(50);

payment.setStrategy(CryptoStrategy);
payment.pay(200);