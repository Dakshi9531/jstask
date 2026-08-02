"use strict";

class Account {
  constructor(user) {
    this.user = user;
    this._fail = 0;
    this._login = false;
  }

  login(pass, correct) {
    if (this._fail >= 3) return console.log("Account locked");

    if (pass != correct) {
      this._fail++;
      return console.log("Incorrect password");
    }

    this._fail = 0;
    this._login = true;
    console.log("Login successful");
  }

  set failed(value) {
    if (value < 0)
      console.log("Failed attempts cannot be negative");
    else
      this._fail = value;
  }

  get failed() {
    return this._fail;
  }

  get status() {
    return this._fail >= 3 ? "Locked" :
            this._login ? "Logged in" : "Logged out";
  }
}

console.log("=== Assignment 3: Getters & Setters ===");

let acc = new Account("neha");

console.log("\n--- Attempt 1 (wrong) ---");
acc.login("wrongpass", "correct123");
console.log("Status:", acc.status);

console.log("\n--- Attempt 2 (wrong) ---");
acc.login("wrongpass", "correct123");
console.log("Status:", acc.status);

console.log("\n--- Attempt 3 (wrong) → Lock ---");
acc.login("wrongpass", "correct123");
console.log("Status:", acc.status);

console.log("\n--- Attempt 4 (correct but locked) ---");
acc.login("correct123", "correct123");
console.log("Status:", acc.status);

console.log("\n--- Assigning to read-only getter ---");
try {
  acc.status = "Logged in";
} catch(e) {
  console.log("TypeError:", e.message);
}
console.log("Status after attempted assign:", acc.status);

console.log("\n--- Setter Validation ---");
acc.failed = -5;
console.log("Failed attempts:", acc.failed); 