const EventBus = {

    events: {},

    subscribe(event, callback) {

        if (!this.events[event]) {
            this.events[event] = [];
        }

        this.events[event].push(callback);
    },

    publish(event, data) {

        if (this.events[event]) {

            this.events[event]
                .forEach(cb => cb(data));
        }
    }
};

EventBus.subscribe("login",
    user => console.log(`${user} logged in`)
);

EventBus.publish("login", "Mudassir");