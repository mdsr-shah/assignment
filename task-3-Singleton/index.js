// Task 3 — Singleton Pattern

const ConfigManager = (function () {

    let instance;

    function createInstance() {
        return {
            appName: "Design Pattern App",
            version: "1.0"
        };
    }

    return {
        getInstance() {

            if (!instance) {
                instance = createInstance();
            }

            return instance;
        }
    };

})();

const config1 = ConfigManager.getInstance();
const config2 = ConfigManager.getInstance();

console.log(config1 === config2); // true