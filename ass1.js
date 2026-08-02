// Assignment 1 — Object Creation Patterns (Tricky)
// Topic: Object Literal vs Factory vs Constructor vs ES6 Class, applied to user records

// 1. Object Literal
const literalUser = { username: "haritha", password: "pass123" };

// 2. Factory Function
function createUser(username, password) {
  return {
    username,
    password,
    login(input) {
      return input === password;
    },
  };
}
const factoryUsers = [
  createUser("dakshi", "abc123"),
  createUser("sindu", "qwerty"),
  createUser("haritha", "hunter2"),
];

// 3. Constructor Function (login on prototype)
function User(username, password) {
  this.username = username;
  this.password = password;
}
User.prototype.login = function (input) {
  return input === this.password;
};
const constructorUsers = [
  new User("dakshi", "abc123"),
  new User("sindu", "qwerty"),
  new User("haritha", "hunter2"),
];

// 4. ES6 Class
class UserClass {
  constructor(username, password) {
    this.username = username;
    this.password = password;
  }
  login(input) {
    return input === this.password;
  }
  static isValidUsername(name) {
    return name.length >= 4;
  }
}
const classUsers = [
  new UserClass("dakshi", "abc123"),
  new UserClass("sindu", "qwerty"),
  new UserClass("haritha", "hunter2"),
];

// 5. Tricky: calling class without new
try {
  UserClass("test", "1234");
} catch (e) {
  console.log("Class without new error:", e.message);
}

// 6. Logging all approaches
console.log("=== Assignment 1: Object Creation Patterns ===");

console.log("\n--- Object Literal ---");
console.log(literalUser);


console.log("\n--- Factory Function ---");
console.log(
  factoryUsers.map((u) => ({ username: u.username, login: u.login("abc123") }))
);


console.log("\n--- Constructor Function ---");
console.log(
  constructorUsers.map((u) => ({
    username: u.username,
    login: u.login("qwerty"),
    sharedPrototype: Object.getPrototypeOf(u) === User.prototype,
  }))
);


console.log("\n--- ES6 Class ---");
console.log(
  classUsers.map((u) => ({ username: u.username, login: u.login("hunter2") }))
);
console.log("isValidUsername('hari'):", UserClass.isValidUsername("hari"));
console.log("isValidUsername('haritha'):", UserClass.isValidUsername("haritha"));


// Prove shared prototype for constructor instances
console.log("\n--- Prototype Sharing Proof ---");
constructorUsers.forEach((u) => {
  console.log(
    `${u.username} -> Object.getPrototypeOf(user) === User.prototype: ${Object.getPrototypeOf(u) === User.prototype}`
  );
});
