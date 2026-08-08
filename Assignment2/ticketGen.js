/*
  Task 6 — Async Generator Ticket Counter
  Map: ticketGen.js
  Trap: combining generators with async delays, using for-await-of
*/

// 1. Async generator: each time it is asked for the next value it waits 500ms,
//    then yields " Ticket #n issued".
async function* issueTickets(count) {
  for (let i = 1; i <= count; i++) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    yield ` Ticket #${i} issued`;
  }
}

// 2. Consume with for await...of — each ticket arrives ~500ms apart.
(async () => {
  for await (const ticket of issueTickets(4)) {
    console.log(ticket);
  }
})();

// 3. Manual .next() on a FRESH async generator (separate from the loop above).
//    Each .next() returns a Promise, so we must await each one.
(async () => {
  const gen = issueTickets(2);
  console.log("first .next():", await gen.next()); // { value: ' Ticket #1 issued', done: false }
  console.log("second .next():", await gen.next()); // { value: ' Ticket #2 issued', done: false }
})();

/*
  PART 4 — normal function* vs async function* .next():
  A normal function*'s .next() returns the { value, done } result object
  SYNCHRONOUSLY, as a plain value. An async function*'s .next() returns a
  PROMISE that eventually resolves to { value, done }, because the generator can
  pause at an `await` while producing its value. That is why you must await each
  .next() (or use for await...of) with an async generator.
*/
