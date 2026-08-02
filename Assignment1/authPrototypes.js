// Assignment 4 - Object.create Inheritance

const prototype = {
  role: "guest",

  login() {
    return `${this.username} logged in as ${this.role}`;
  },

  logout() {
    return `${this.username} logged out`;
  }
};

const user1 = Object.create(prototype);
user1.username = "arjun";

const user2 = Object.create(prototype);
user2.username = "sara";
user2.role = "admin";


console.log("=== Assignment 4: Prototypal Inheritance with Object.create ===");

console.log("\n--- Login Results ---");
console.log(user1.login());
console.log(user2.login());


prototype.role = "member";

console.log("\n--- After sessionHandler.role = 'member' ---");
console.log(user1.login());
console.log(user2.login());


console.log("\n--- Where Properties Live ---");
console.log("Object.keys(user1):", Object.keys(user1));
console.log(
  "Prototype keys:",
  Object.getOwnPropertyNames(Object.getPrototypeOf(user1))
);


console.log("\n--- Logout (polymorphic) ---");
console.log(user1.logout());
console.log(user2.logout());
