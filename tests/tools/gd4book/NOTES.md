# The Eye of the Dragon (Golden Dragon 4): how the guide was built

- Source: a text PDF; sections cut with mkcols.py and parse.py (as for GD3). All 310 sections found, in order. Every
  "turn to" in the text matches a guide target, apart from those reached through hooks (15, 77, 89, 235) and two
  fallbacks the book does not give: 79 (neither Befuddle nor Dagger of the Mind left: you let the Orb go, 241) and 281
  (no ghost you know of: look for a boat, 72).
- Spells (each once): offered ones are choices with 'spell:NAME' conditions that cross the spell off; the four
  anytime spells come from the book's acts: Dagger of the Mind (before the first combat roll, 2 off a foe),
  Invulnerability (undo the wound of the last round, stop a wound that would kill you, or escape a FLEE's parting
  blow), Dodge (pass an AGILITY roll, or FLEE untouched), Healing (+15 from the Character Sheet, not in a fight).
  Nuckelavee (151 on) blocks them until you are free of him (22, 97, 183).
- Engine (gdg.js): book.acts/act ('fight', 'pend', 'test', 'flee'), book.hitPend (a shield roll or a spell before a
  wound lands), fight rows {youDice:n}, fights with a check each round (153, the plank), three-dice tests, a die roll
  with a +1 condition (138, the Glove), flee hurt (270, 12), carry kept on FLEE (43 to 153), book.smod (sword
  modifiers), book.dbl6 (the Glove's double 6), book.uses without an item.
- Hooks: Finger of Fate, Jacks, Mix-Up, the Kraken's ink, the swim (each item rolled for), the ghost's fright, Chu's
  wager, washing the boots, the snapped sword and the broadsword, the reset at 226, the two lost items at 301.
- Checks: simgd (every section, and with long walks): no errors, nothing stuck, every section reached. Golden path wins
  at 310 in 194 taps (WAY recorded in the golden file). t/unit.js: 37 checks, all OK. Map: 0 problems, 0 crossings,
  0 overlaps. Browser walks at 1280 and 390: no errors.
