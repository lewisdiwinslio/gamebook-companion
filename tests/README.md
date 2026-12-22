# Tests

`bash tests/check_all.sh` is the gate. Every change to a guide, a map or the shared engine must end with
`GATE PASSED` before it is pushed or reported done. See STANDARDS.md for what it checks and the order of work.

- `golden/` – recorded winning paths, one or more per book, replayed by `golden_check.sh`.
- `simwin.js`, `simwinS.js` – finders for new winning-path recordings (T&T; Fighting Fantasy and Sorcery!).
- `maps/` – map label checks and nudging (`overlap.py`, `fixlab.py`, `apply.js`), full-reveal renders (`full.js`).
- `tools/` – the working tools the gate runs: path simulations (`sim`), every-move map checks and map data (`maps`),
  hand-drawn map makers (`hand`), read-through notes (`readthrough`), browser walk-throughs (`browser`).
  `check_all.sh` copies them into /tmp on a fresh machine.

Known harness limits (not bugs in the app): the Arena of Khazan books set their fights up in earlier sections, so their
simulations run from the start only; their 20A stuck spot is the harness, not the book. Buffalo Castle's 7E is the
book's trap for readers who skip ahead (no choice leads there), so the map check leaves it out.
