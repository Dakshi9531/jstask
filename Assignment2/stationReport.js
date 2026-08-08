/*
  Task 4 — Partial Failure Report
  Map: stationReport.js
  Trap: Promise.all() short-circuits on the first rejection
*/

function checkStation(name, willFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (willFail) reject(new Error(`${name} is OFFLINE`));
      else resolve(`${name} is OK`);
    }, Math.random() * 1000);
  });
}

const stations = [
  checkStation("Chennai", false),
  checkStation("Bangalore", true),
  checkStation("Vijayawada", false),
  checkStation("Nellore", true),
];

// 1. Promise.all() — only ever ONE error is reported, even though two stations
//    (Bangalore, Nellore) fail. Promise.all() short-circuits: it rejects with
//    the FIRST rejection that settles and ignores everything after that.
Promise.all(stations)
  .then((results) => console.log("Promise.all resolved:", results))
  .catch((err) => console.log("Promise.all caught (only one):", err.message));

// 2 & 3. Promise.allSettled() — waits for EVERY check, then build the summary.
Promise.allSettled(stations).then((results) => {
  const summary = results.reduce(
    (acc, result) => {
      if (result.status === "fulfilled") {
        acc.okCount += 1;
      } else {
        acc.failedCount += 1;
        acc.failedStations.push(result.reason.message);
      }
      return acc;
    },
    { okCount: 0, failedCount: 0, failedStations: [] }
  );
  console.log("Summary:", summary);
});

/*
  PART 4 — ONE-LINE RULE:
  Use Promise.all() when you need ALL promises to succeed and want to abort on
  the very first failure; use Promise.allSettled() when you want the outcome of
  every promise, whether it fulfilled or rejected.
*/
