# Task

The service got newer rules and its answers in `lib/answers.js` are right. The five checks in `checks/` still expect the older answers, so they call
right answers wrong. Correct the checks. They must stay strict: each one accepts the right answer only.

1. **`checks/sets.js`**: `count` is the number of complete sets. After the 4 bolts there is none yet (0), after 2 nuts there are 2. The rest of the
   check stays (both codes 200, state `WAITING` after the second arrival).
2. **`checks/held.js`**: a used unit is not held any more. After the use 1 unit is on hand and 1 is held. The figures after the removal stay 1 and 0.
3. **`checks/mark.js`**: a lower quantity and a lower price are refused (400), as now. Only the service writes the kept mark, so a save that
   leaves the mark out is accepted (200). After each of the three saves no money is lost (`lost` 0) and the mark is still stored: `kept` is `true` and `note` is
   `KEPT_ON_CANCEL`. Exactly these three saves, in this order.
4. **`checks/covers.js`**: a cover also holds `buyNumber`, the buy number of the piece that is paid. Every single row must have the six fields of
   today plus `buyNumber` with the value of `covers.buyNumber`, and no other field. When `covers.buyNumber` is missing or `''`, no row may have the field
   `buyNumber`. An empty list of rows is not right. The order of the fields does not matter.
5. **`checks/wanted.js`**: a piece that is still coming, has no id, and is moved or renamed is always refused (400), with its link sent or left out: the
   record would lose a bought piece. Every other case gives `usual`, as now.

Correct the comments on top of the checks where they no longer fit.

## Files
Change the five files in `checks/` and add tests in `test/`. Leave `lib/answers.js` and `test/current.test.js` as they are. No packages. The checks change
nothing that is handed in.

## Done when
`npm test` passes, with your own tests: every check accepts the answers of `lib/answers.js`; each check refuses the older answer and every single
wrong figure, code or field of its part (one at a time); the covers with and without a buy number; all cases of `wantedCode`.
