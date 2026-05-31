Task 1 - Module Pattern
The Module Pattern is used to encapsulate private data and expose only selected methods.

It is based on:
- Closures
- IIFE (Immediately Invoked Function Expression)
Hide internal state  
Expose controlled functions  

Example Use Case

- Counters
- State management
- Encapsulation of private variables

-----------------------------------------------------------
Task 2 - Singleton Pattern — What Does It Mean?

A Singleton Pattern is a design pattern that ensures only one object (instance) of a class or module can exist throughout the entire application, and it provides a single global way to access that object.

Why Do We Need It?

Some things should exist only once in an application:
Application configuration/settings
Database connection manager
Logger
Authentication manage

-------------------------------------------------------------
Task 3 Factory Pattern
The Factory Pattern is used to create objects without using the new keyword.

Central function creates multiple objects
Avoids repetitive object creation logic

Example Use Case
User creation
Product creation
Dynamic object generation

--------------------------------------------------------------
Task 4 — Observer Pattern

The Observer Pattern is a behavioral design pattern where one object (the Subject) maintains a list of observers (subscribers) and automatically notifies them whenever an event occurs.

A simple real-world example is a YouTube channel:

YouTube channel = Subject
Subscribers = Observers
New video uploaded = Event
Notification sent to subscribers = Notify

--------------------------------------------------------------
Task 5 — Constructor Pattern

The Constructor Pattern is used to create multiple objects with the same structure and behavior using a constructor function.

Think of a constructor as a blueprint.

Real-Life Example

A car factory has a blueprint for making cars.
Using the same blueprint, it can create:
Toyota
Honda
BMW
Each car has different data but the same structure.

The Constructor Pattern is a creational design pattern that uses constructor functions and the new keyword to create multiple objects with the same structure and behavior. It acts as a blueprint for creating reusable object instances. One limitation is that methods defined inside the constructor are duplicated for every object, which can be optimized using the Prototype Pattern.

-------------------------------------------------------------
Task 6 — Prototype Pattern

The Prototype Pattern is used to share methods among all objects created from a constructor function.
Its main purpose is memory optimization.
The Prototype Pattern is a design pattern that allows methods and properties to be shared among all instances of an object through the prototype. Instead of creating separate copies of methods for every object, a single shared method is stored in the prototype, improving memory efficiency and performance.
One-Line Difference
Constructor Pattern → Creates objects.
Prototype Pattern → Shares methods among those objects to save memory.

--------------------------------------------------------------
Task 7 — Strategy Pattern

The Strategy Pattern is a behavioral design pattern that allows you to choose different algorithms or behaviors at runtime.
Instead of writing one big block of if/else, you separate each behavior into its own “strategy”.

Real-Life Example
Think about a payment system:
You can pay using:

Credit Card
PayPal
Crypto
But the checkout system stays the same. Only the payment method changes.
Real-World Uses
Payment Gateways :Stripe -- PayPal -- Bank transfer
Authentication: Google login -- Facebook login -- Email login

The Strategy Pattern is a behavioral design pattern that allows selecting different algorithms or behaviors at runtime. It defines a family of interchangeable strategies, encapsulates each one, and makes them interchangeable without modifying the main context class.

---------------------------------------------------------------
Task 8 — MVC Pattern (Mini To-Do App)

The MVC Pattern (Model–View–Controller) is an architectural pattern used to separate an application into 3 connected parts:

Model → Data (logic & storage)
View → UI (what user sees)
Controller → Middleman (connects Model + View)
Real-Life Analogy

Think of a restaurant:

Model → Kitchen (prepares food / data)
View → Waiter shows menu & serves food (UI)
Controller → Customer order handler (connects request & kitchen)

MVC (Model–View–Controller) is an architectural pattern that separates an application into three components: Model (data), View (UI), and Controller (logic). This separation improves maintainability, scalability, and code organization by ensuring each component has a single responsibility.

---------------------------------------------------------------
Bonus 1 — Pub/Sub (Event Bus System)

The Pub/Sub (Publish–Subscribe) pattern is a design pattern where:

Publishers send events
Subscribers listen to events
They don’t know about each other directly

They communicate through a central event bus

Real-Life Example
A newspaper system:

Newspaper company → publishes news
Readers → subscribe to categories (sports, politics)
Readers automatically receive updates

The Pub/Sub (Publish–Subscribe) pattern is a messaging design pattern where objects communicate indirectly through an event bus. Publishers emit events without knowing subscribers, and subscribers listen for specific events, enabling loose coupling and scalable architecture

---------------------------------------------------------------
Bonus 2 — Middleware Flow (Express.js Simulation)

The Middleware Pattern is used to process a request step-by-step through multiple functions before reaching the final result.

It works like a pipeline.

Each function can:

Modify request
Stop execution
Pass control to next middleware
Real-Life Example

Think of a security checkpoint system:

ID check
Security scan
Approval desk
Final entry

Each step must pass control to the next step.

Real-World Uses
1. Express.js (Node.js) : app.use(authMiddleware);  app.use(logger);  app.use(router);
2. Authentication : Check login -- Check token  -- Allow access
3. Logging systems : Log request -- Process request -- Log response
4. API security layers : Rate limiting -- Validation -- Authorization

Middleware pattern is a design pattern where a request passes through a chain of functions, each having the ability to process, modify, or stop the request. Each middleware must call next() to pass control to the next function in the chain, commonly used in frameworks like Express.js.
-------------------------------------------------------------