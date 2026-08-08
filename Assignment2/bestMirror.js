/*
  Task 5 — First Success Wins
  Map: bestMirror.js
  Trap: Promise.any() vs Promise.race() when failures are involved
*/

const mirror1 = new Promise((_, reject) => setTimeout(() => reject("Mirror 1 down"), 200));
const mirror2 = new Promise((resolve) => setTimeout(() => resolve("Mirror 2 OK"), 800));
const mirror3 = new Promise((_, reject) => setTimeout(() => reject("Mirror 3 down"), 400));

// 1. Promise.race() — settles with the FIRST promise to settle, even a
//    rejection. mirror1 rejects at 200ms, so race rejects almost immediately,
//    even though a perfectly good mirror (mirror2) is on the way at 800ms.
Promise.race([mirror1, mirror2, mirror3])
  .then((res) => console.log("race resolved:", res))
  .catch((err) => console.log("race rejected:", err));

// 2. Promise.any() — ignores rejections until at least one promise RESOLVES.
//    mirror1 and mirror3 reject, but mirror2 resolves at 800ms -> "Mirror 2 OK".
Promise.any([mirror1, mirror2, mirror3])
  .then((res) => console.log("any resolved:", res))
  .catch((err) => console.log("any rejected:", err));

// 3. Make ALL FOUR mirrors reject on purpose and wrap Promise.any() in
//    try/catch using async/await.
(async () => {
  const failingMirror = (label, ms) =>
    new Promise((_, reject) => setTimeout(() => reject(`${label} down`), ms));

  const allDown = [
    failingMirror("Mirror 1", 200),
    failingMirror("Mirror 2", 300),
    failingMirror("Mirror 3", 400),
    failingMirror("Mirror 4", 500),
  ];

  try {
    await Promise.any(allDown);
  } catch (err) {
    // Special error type: AggregateError — err.errors holds EVERY rejection
    // reason that Promise.any() collected before giving up.
    console.log("All mirrors failed:", err.name);
    console.log("err.errors:", err.errors);
  }
})();

/*
  PART 3 — SPECIAL ERROR TYPE (comment):
  When every input promise rejects, Promise.any() rejects with an
  AggregateError. Unlike a normal Error, an AggregateError carries an .errors
  array that contains ALL of the individual rejection reasons, so the caller can
  see every failure, not just the first one.
*/
