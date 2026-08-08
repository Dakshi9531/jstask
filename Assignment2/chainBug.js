/*
  Task 2 — Fix the Silent Race Condition
  Map: chainBug.js | Trap: a .then() that forgets to return a promise

  BUGGY VERSION (as given) — OBSERVED OUTPUT when run:
    Step 1:  Parcel dispatched
    Step 2: undefined                              <- data is undefined!
    Step 3:  Station 2 processed: undefined
  Step 2 logs immediately; the pipeline does NOT wait 1500ms for Station 1,
  because stationOneWork()'s promise is created but never returned/awaited
  inside the first .then() callback.
*/
// function stationOneWork() {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(" Parcel sorted at Station 1"), 1500);
//   });
// }
// function stationTwoWork(data) { ... }
// function runPipeline() {
//   return Promise.resolve(" Parcel dispatched")
//     .then((data) => {
//       console.log("Step 1:", data);
//       stationOneWork(); // BUG: result never returned
//     })
//     .then((data) => { ... });
// }

// ---- FIXED VERSION (smallest possible change: ONE missing keyword `return`) ----
function stationOneWork() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(" Parcel sorted at Station 1"), 1500);
  });
}

function stationTwoWork(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(` Station 2 processed: ${data}`), 500);
  });
}

function runPipeline() {
  return Promise.resolve(" Parcel dispatched")
    .then((data) => {
      console.log("Step 1:", data);
      return stationOneWork(); // FIXED: `return` is the one missing keyword
    })
    .then((data) => {
      console.log("Step 2:", data); // now " Parcel sorted at Station 1"
      return stationTwoWork(data);
    })
    .then((finalData) => {
      console.log("Step 3:", finalData);
    });
}

runPipeline();

// ---- REWRITE #2: async/await — identical output and identical timing ----
async function runPipelineAsync() {
  const data = await Promise.resolve(" Parcel dispatched");
  console.log("Step 1:", data);

  const station1 = await stationOneWork();
  console.log("Step 2:", station1);

  const finalData = await stationTwoWork(station1);
  console.log("Step 3:", finalData);
}

runPipelineAsync();

/*
  PART 4 — WHY FORGETTING `return` BREAKS THE CHAIN SILENTLY:
  A .then(callback) resolves the chain with whatever the callback RETURNS. If the
  callback returns nothing, the returned value is `undefined`, so the chain
  immediately continues with undefined — the inner promise (stationOneWork) still
  executes, but its result is simply dropped. Nothing throws, because calling a
  function that returns a promise and ignoring the result is perfectly valid
  JavaScript, not an error. That is what makes the bug "silent": the pipeline
  still "runs", it just doesn't wait.
*/
