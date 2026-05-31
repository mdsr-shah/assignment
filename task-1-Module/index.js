// Task 1 — Module Pattern

const CounterModule = (function () {
    let count = 0; // private

    return {
        increment() {
            count++;
        },

        decrement() {
            count--;
        },

        getCount() {
            return count;
        }
    };
})();

CounterModule.increment();
CounterModule.increment();

console.log(CounterModule.getCount()); // 2

CounterModule.decrement();

console.log(CounterModule.getCount()); // 1