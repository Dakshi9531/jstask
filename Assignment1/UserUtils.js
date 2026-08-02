"use strict";

// Assignment 2 — Object.assign & Object.freeze (Tricky)
// Topic: Merging account settings and locking a user profile

// 1. Default Settings
const defaultSettings = {
  theme: "light",
  notifications: { email: true, sms: false },
};

// 2. User Preferences
const userPreferences = {
  theme: "dark",
  notifications: { sms: true },
};

// 3. Merge with Object.assign (shallow copy)
const finalSettings = Object.assign({}, defaultSettings, userPreferences);

// 4. Log and explain shallow copy

console.log(finalSettings);


// 5. Fix with spread of nested objects
const fixedSettings = Object.assign({}, defaultSettings, userPreferences, {
  notifications: {
    ...defaultSettings.notifications,
    ...userPreferences.notifications,
  },
});
console.log("\n--- Deep Merge (fixedSettings) ---");
console.log(fixedSettings);
// Confirm email: true and sms: true are both present

// 6. Freeze the settings
Object.freeze(fixedSettings);

// 7. Try to mutate frozen object in strict mode
try {
  fixedSettings.theme = "blue";
} catch (e) {
  console.log("\n--- Freeze Mutation Attempt ---");
  console.log("TypeError:", e.message);
}

// 8. Tricky: nested object is NOT frozen — Object.freeze is shallow
console.log("\n--- Nested Object Mutation (shallow freeze) ---");
console.log("Before:", JSON.parse(JSON.stringify(fixedSettings)).notifications);
fixedSettings.notifications.sms = false;
console.log("After:", fixedSettings.notifications);

