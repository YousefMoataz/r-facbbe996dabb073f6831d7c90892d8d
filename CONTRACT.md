# Contract

`lib/answers.js` stands in for the service. `answers()` gives a fresh copy of what it answers today, and those answers are right.

| Part | Fields |
|---|---|
| `sets` | `first`, `second`: `{ code, count, state }` after the 4 bolts and after the 2 nuts. `count`: how many complete sets there are |
| `held` | `use`, `remove`: `{ code }`; `before` (after the use), `after` (after the removal): `{ onHand, held }`, in units |
| `mark` | a list of three saves `{ sent, code, lost, kept, note }`. `sent`: what was changed (`quantity`, `price`, `mark`); `lost`: the money no longer owed after it; `kept`, `note`: the mark as it is stored after the save |
| `covers` | `buyNumber`: the buy number of the piece that is paid; `rows`: the stored covers |

`code`: 200 accepted, 400 refused.

## The checks (names and arguments stay)
| Function | Gets | Gives |
|---|---|---|
| `setsOk(sets)`, `heldOk(held)`, `markOk(mark)`, `coversOk(covers)` | the part of the same name above | `true` when the answers are right, else `false` |
| `wantedCode({ place, ids, change, link, usual })` | `place`: `coming` or `shelf`; `ids`: `own` or `none`; `change`: `moved`, `renamed` or another word; `link`: `sent` or `left out`; `usual`: 200 or 400 | the code that is right |

Samples: `wantedCode({ place: 'coming', ids: 'none', change: 'moved', link: 'sent', usual: 200 })` is 400;
`wantedCode({ place: 'shelf', ids: 'none', change: 'moved', link: 'sent', usual: 200 })` is 200.
