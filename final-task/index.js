// Singleton
const AppConfig = (function () {

    let instance;

    function create() {
        return {
            appName: "E-Commerce Store"
        };
    }

    return {
        getInstance() {
            if (!instance) {
                instance = create();
            }
            return instance;
        }
    };

})();

// Factory
function createUser(name) {
    return {
        name
    };
}

// Strategy
const PayPal = {
    pay(amount) {
        console.log(`Paid ${amount} using PayPal`);
    }
};

const CreditCard = {
    pay(amount) {
        console.log(`Paid ${amount} using Credit Card`);
    }
};

class Checkout {

    constructor(strategy) {
        this.strategy = strategy;
    }

    process(amount) {
        this.strategy.pay(amount);
    }
}

const user = createUser("Mudassir");

const checkout =
    new Checkout(PayPal);

checkout.process(500);

console.log(AppConfig.getInstance());