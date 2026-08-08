/*
  Task 7 — Trick Questions (Answer as Comments)
  Map: answers.js
  No code execution needed — each question is answered as a comment block.
*/

/*
  1. Three chained .then() on an already-resolved promise, plus a setTimeout(fn, 0)
     queued before any of them run — which runs first, and why?

     The .then() callbacks run FIRST (all three, in order). Why: Promise
     callbacks are MICROTASKS, while setTimeout callbacks are MACROTASKS. The
     event loop drains the ENTIRE microtask queue before it ever looks at a
     macrotask, so even though the 0ms timer was queued earlier, the whole
     .then() chain still wins.
*/

/*
  2. Does `await` block the entire JavaScript engine while it waits?

     No — it only pauses the CURRENT async function. When an async function hits
     an await, it suspends itself and yields control back to the event loop, so
     all other tasks, timers, callbacks and promises keep running; the engine is
     never frozen.
*/

/*
  3. Using a plain (non-async) for...of loop over a generator that yields
     Promises — is the loop variable the resolved value or the Promise object?

     The Promise object itself. Why: for...of merely calls generator.next() and
     assigns the returned .value to the loop variable directly; it performs no
     awaiting. Unwrapping to the resolved value requires for await...of (or
     manually awaiting each yielded promise).
*/

/*
  4. Promise.allSettled() — the exact two possible values of `status`, and what
     accompanies each:

     - "fulfilled", accompanied by a `value` property
     - "rejected",  accompanied by a `reason` property
     So each result object is either { status: "fulfilled", value } or
     { status: "rejected", reason }.
*/
