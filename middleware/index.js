// Express.js Middleware Simulation

// Store all middleware functions
const middlewares = [];

function use(fn) {
    middlewares.push(fn);
}


function run(req) {

    let index = 0;

    function next() {

        // If all middlewares are executed, stop
        if (index >= middlewares.length) {
            return;
        }

        // Get current middleware and move index forward
        const middleware = middlewares[index++];
        
        // Execute middleware with req and next
        middleware(req, next);
    }

    // Start chain
    next();
}

// ================================
// MIDDLEWARES
// ================================

// 1. Logger Middleware
use((req, next) => {
    console.log("🔹 Logger: Request received");

    req.loggedAt = new Date().toISOString();

    next();
});

// 2. Authentication Middleware
use((req, next) => {
    console.log("🔹 Auth: Checking user");

    if (!req.user) {
        console.log("❌ Access Denied: No user found");
        return; // stop chain here
    }

    console.log("✅ User authenticated:", req.user);

    next();
});

// 3. Data Processing Middleware
use((req, next) => {
    console.log("🔹 Processing: Modifying request");

    req.processed = true;
    req.data = "Sample processed data";

    next();
});

// 4. Final Handler (like Express route handler)
use((req) => {
    console.log("🔹 Final Handler: Sending Response");

    console.log("📦 Final Request Object:");
    console.log(req);
});


// RUN TEST REQUESTS

console.log("\n===== TEST 1: WITH USER =====\n");

run({
    user: "Mudassir"
});

console.log("\n===== TEST 2: WITHOUT USER =====\n");

run({});