// Assignment 5 - Classes, super(), Private Fields, Polymorphism

class User {
  static total = 0;

  constructor(name) {
    this.username = name;
    User.total++;
  }

  logout() {
    console.log(`${this.username} logged out`);
  }
}


class Admin extends User {
  #pass;

  constructor(name, pass) {
    super(name);
    this.#pass = pass;
  }

  login(input) {
    console.log(input === this.#pass ? "Access granted" : "Access denied");
  }

  get hasPassword() {
    return true;
  }

  logout() {
    super.logout();
    console.log("(admin session cleared)");
  }
}


class Guest extends User {
  logout() {
    super.logout();
    console.log("(guest data discarded)");
  }
}


const admin = new Admin("neha", "s3cret");
const guest = new Guest("visitor1");

console.log("=== Assignment 5: ES6 Classes, super(), Private Fields, Polymorphism ===");

console.log("\n--- Login Attempts ---");
admin.login("wrong");
admin.login("s3cret");

console.log("\n--- Polymorphic Logout ---");
[admin, guest].forEach(user => user.logout());

console.log("\n--- Static TotalUsers ---");
console.log("User.totalUsers:", User.total);

console.log("\n--- Private Field Check ---");
console.log("admin.hasPassword:", admin.hasPassword);
