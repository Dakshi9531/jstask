/*
  Task 3 — Timeout Race
  Map: fetchWithTimeout.js
  Trap: Promise.race() where the loser keeps running in the background
*/

function unreliableServer(delayMs, label) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(` Response from ${label}`), delayMs);
  });
}

// 1. withTimeout(promise, ms) — settles like `promise`, UNLESS ms pass first.
//    Uses Promise.race() between the real promise and a "timeout" promise.
function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error(" Timeout")), ms);
    }),
  ]);
}

// 2. Server A is slow (3000ms) but timeout is 1000ms -> rejects with " Timeout".
withTimeout(unreliableServer(3000, "Server A"), 1000)
  .then((res) => console.log("Resolved:", res))
  .catch((err) => console.log("Rejected:", err.message));

// 3. Server B is fast (500ms) and beats the 1000ms timeout -> resolves.
withTimeout(unreliableServer(500, "Server B"), 1000)
  .then((res) => console.log("Resolved:", res))
  .catch((err) => console.log("Rejected:", err.message));

/*
  PART 4 — THE TRAP:
  After the 1000ms timeout wins the race and our .catch() runs, Server A's
  original 3000ms setTimeout is STILL alive in the background and will later
  call resolve(" Response from Server A"). That resolve is simply ignored (a
  promise can settle only once), but the timer still keeps the Node process from
  exiting until it fires at 3000ms. Promise.race() cannot cancel the loser
  because race() has no mechanism to abort the other promises — promises are not
  cancellable by design, and the loser's executor keeps running to completion.
  To ACTUALLY stop an in-flight request you need a real cancellation API, such
  as AbortController for fetch (passing { signal }), or clearTimeout() when you
  own the timer yourself.
*/
