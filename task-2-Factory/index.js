// Task 2 — Factory Pattern

function createUser(name, role) {
    return {
        name,
        role,

        login() {
            console.log(`${this.name} logged in as ${this.role}`);
        }
    };
}

const user1 = createUser("Mudassir", "Admin");
const user2 = createUser("Ali", "Student");

user1.login();
user2.login();