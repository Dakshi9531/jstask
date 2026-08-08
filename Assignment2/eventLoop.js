/*
  Task 1 — Predict the Exact Output
  Map: eventLoop.js
  Trap: sync code vs microtasks (Promises) vs macrotasks (setTimeout/setInterval)

  PART 1 — PREDICTION (written BEFORE running the file):
  First 5 lines printed, in the order they actually appear:
    1. A. Station Master starts duty
    2. G. Station Master ends duty
    3. D. Microtask 1
    4. E. Microtask 2
    5. B. Late train arrives

  Pre-analysis for that order:
    - "A" and "G" are plain synchronous console.log calls, so they run
      back-to-back before the event loop ever gets control back.
    - Promise .then() callbacks are MICROTASKS: they run as soon as the current
      synchronous script finishes, before any timer callback.
    - setTimeout callbacks (even with 0ms) are MACROTASKS: they only run after
      the microtask queue is completely empty.
    - So D and E (microtasks) beat B (macrotask) even though B says "0ms".
*/

console.log("A. Station Master starts duty");

setTimeout(() => console.log("B. Late train arrives"), 0);

const announce = setInterval(() => {
  console.log("C. Repeated announcement");
}, 100);

Promise.resolve()
  .then(() => console.log("D. Microtask 1"))
  .then(() => console.log("E. Microtask 2"));

setTimeout(() => {
  console.log("F. Clearing announcements");
  clearInterval(announce);
}, 250);

console.log("G. Station Master ends duty");

/*
  PART 2 — AFTER RUNNING (compare prediction with reality):
  Observed output: A, G, D, E, B, C, C, F
  Every line of the prediction matched — no correction needed.

  PART 3 — WHY "G" PRINTS BEFORE "D"/"E", AND WHY "D"/"E" PRINTS BEFORE "B":
  "G" prints before "D"/"E" because it is synchronous code: the entire current
  call stack runs to completion, and only then does the engine drain the
  microtask queue. "D"/"E" print before "B" because Promise .then() callbacks
  are microtasks while setTimeout callbacks are macrotasks. setTimeout(0) means
  "run this after at least 0ms", but it is still queued as a macrotask, which is
  only processed AFTER the microtask queue is completely empty.

  PART 4 — WHY "C" KEEPS PRINTING UNTIL "F", AND WHY THE INTERVAL MUST BE CLEARED:
  setInterval re-queues its callback as a fresh macrotask every ~100ms, so "C"
  keeps firing forever until something stops it. Node keeps the process alive as
  long as any timer is still pending (the interval is "referenced"). Calling
  clearInterval(announce) cancels it; once every pending timer has run, the event
  loop empties and the Node process exits on its own.
*/
