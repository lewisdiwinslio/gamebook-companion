# Gamebook companion: how every guide and map is made

These are the rules learned building the guides so far. Every new guide and every new map follows all of them.
Nothing is shown to the user as done until every check below has passed.

## The gate: nothing ships until it passes
Run `bash tests/check_all.sh` after every change to a guide, a map or the shared engine, and before reporting anything
done. It must end with GATE PASSED. It runs, in order:
1. every recorded winning path (tests/golden), each must still reach its end;
2. random-path simulations of every Tunnels & Trolls guide (no errors, no stuck spots beyond the listed harness limits);
3. random-path simulations of every Fighting Fantasy and Sorcery! guide (no errors);
4. every possible move on every map (on the map, place drawn, way shown) and no crowded labels.
A new guide or map is added to the gate in the same change: its recording in tests/golden, its key in check_all.sh,
its map data in tests/tools/maps/data. The tools it runs live in tests/tools, so a fresh machine can run it.
The browser walk-through on a computer screen and the full page-by-page read-through still come on top of the gate.

## Order of work for a new guide
1. Read the rules and every section's page image; note every place, choice, roll, fight, item and flag.
2. Build the guide; build its map from the book's own directions and names.
3. Full side-by-side read-through of every section against its page; fix every mismatch; write rulings for unclear text.
4. Record its winning path; add it to the gate; run the gate until it passes.
5. Walk it in the browser on a computer screen; look at the map full size and in play, in every theme.
6. Push to GitHub, update the Claude copy, and report briefly.

## Book files
- When new scans arrive, compare each with the copy already in the collection and keep the better one: sharper, complete
  (no missing or repeated pages), selectable text where possible. Never swap the copy a built guide's page links are made
  for unless the guide is re-linked to the new copy.

## Working with the user
- The user plays on the GitHub copy (https://lewisdiwinslio.github.io/gamebook-companion/). Push there and keep the Claude copy in step; say "updated", never "published".
- No shortcuts. Work it to perfection, then report briefly. Expect "is it perfect?" and be able to say yes honestly, or say exactly what is not.
- American spelling everywhere (armor, defense, center, color).
- No Apple or iPhone assumptions. Chrome is the browser.

## Guides (play rules)
- Faithful to the book: every section, every choice, every number checked against the page images, not just OCR.
  Old-style numerals misread (0/9/3, 1/2/7, 5/3): check every "turn to" target with a cropped image of the page.
- Full read-through, every time, for every guide: read EVERY section's page image side by side with the guide's
  steps for that section (all choices and their conditions, every number, every item gained or lost, every flag,
  every fight's stats and special rules, where each roll leads). Spot checks, OCR matches and checking only the
  numbers do not count. A guide is not done until all its sections have been read this way and every mismatch fixed.
- Where the book is unclear, write down the reading chosen (a ruling) and let the player switch to the other reading.
- T&T armor outside a fight: where the book says armor helps or doesn't, follow the book. Where it only says "take N hits"
  for a physical blow (a trap, a fall, rocks), armor counts at face value with no warrior doubling (Deluxe rulebook's
  trap example; Abyss) — the engine's trapArm ruling, switchable to "as in combat". Missed saving rolls stay off CON unless the book says otherwise.
- Sorcery! reference rules ("turn to the reference less N") are offered on choice cards and "Turn to" cards alike.
- A recorded winning path uses a reference rule only where the book means it (given as an EDGES hint), never as a shortcut.
- After a death the guide shows how it happened and lets the player go back to one of the last sections they reached.
- Every book gets a scripted run of its winning path, run again after every change to the shared engine.
- Follow the reading flow exactly: every "turn to" waits for a tap; nothing jumps ahead; lettered sub-paragraphs flow on.
- Every roll in play is manual: the player taps the dice. Auto-roll only at character creation.
- Dice are drawn with the shape of their number of sides.
- Pre-made heroes from the book are offered as choices; nothing loads by itself.
- Show the stat evaluation after rolling; offer a name button with random names.
- Start at the book's real beginning (its introduction / section 1), never mid-book.
- Run-on sections show the next page; the PDF page for each section is right; warn if the user's PDF is a different copy.
- Test: simulations of every path (no stuck states, the win reachable), browser walk-throughs on a computer screen (the user plays on a computer, not a phone), PDF pages.
- Recorded winning path: every book keeps a recorded play-through from the start to its winning end (tests/golden), replayed after every change; it must still reach the same end. Where a random walk cannot solve the book's puzzles, a route of waypoints is given, and until then an endgame recording from a late section.

- Dice: tapping shakes the dice briefly; the result then tumbles into the tray and lands on the numbers actually rolled.
- Fights show a battle card: both sides' Stamina/CON (or Monster Rating) as bars, and last round's Attack Strengths
  (T&T: last round's hit totals), with the winner marked.
- Each guided book shows its cover as the title picture, drawn from the player's own PDF in their browser; the app
  never carries cover art itself. Wraparound scans use the front half.
- Built for a computer screen: wide two-column play (book left, guide right, guide sticky and scrolling on its own),
  compact header in play.

## Maps
- Every guide gets its own map, built the way a reader would draw it: one spot per real place, north stays north,
  distances make sense, and no two trails or corridors cross unless the book has them meet.
- Build the geography from the book's own text: directions ("go north", "the path to your left"), street and road
  names, what each place is (tavern, temple, cave, well, gate, river). Read the book for context clues; do not let a
  graph-layout program or name-matching rules decide where things are.
- A section is a place only when the book moves you there. Fights, rolls, rewards and deaths happen where you are.
  The same fork or room reached from different sides is one place.
- Draw each kind of place as itself, in the style of its area: dungeons as floor plans on squared paper (rooms with
  walls, corridors, water as water), sewers as channels, cities as streets between blocks with walls, gates and the sea,
  forests, hills, plains and mountains as land with trails, an arena as an arena, a pocket universe as separate chambers.
- Hand-drawn finish: wobbly ink, old-map lettering, border, title cartouche, compass rose, scale bar, and small fitting
  touches (stains, cobwebs, birds, ships, "here be serpents"). Professional, never childlike.
- The map fills in as you travel: places when visited, roads when walked, stubs for ways seen but not taken, dotted
  lines only for jumps actually taken (magic, trapdoors, being carried off). A red ring marks where you are, and the
  map scrolls to it. Unexplored ground stays covered (trees or blocks over hidden trails).
- Walking into or out of a plan drawn beside the map (a city, a floor, a palace) is a walk, not a jump: a solid line
  with an arrow from the place, labeled with where it leads ("to the city of Athens", "to the Cellars"); three or
  more ways out onto the map from one place become one arrow, "out of" the plan. Each such move is judged walk or jump
  from the book's own words and listed in tools/hand/exits.py; the arrows cross no road and no label.
- Check every possible move in the book: after each step you are on the map, the place is drawn, and the way you
  went is shown. Zero failures before it ships. Then look at it full size and in play on a computer screen.
- Labels: each name once, readable, clear of lines; long corridor descriptions left off.

- Map marks: crossed swords where a fight was won, a chest where something was found, a drop of blood for a close call
  (a quarter of CON/Stamina or less), a red cross where a hero died. They stay on the map across trips.
- Region names come only from the book's own text (Goblin Lake, Gull, Low Xamen, Mampang Fortress, Port Blacksand, the
  underground river, Darkwood Forest...) and appear once you reach a place in them; a map with no named areas gets none.
- After any map change, render every map fully revealed and run tests/maps/overlap.py: no label may overlap another or
  touch the frame (tests/maps/fixlab.py + apply.js nudge them).

## Readability
- Text on the page background must read in every book's colors (check the Fighting Fantasy dark green and the
  Sorcery! night theme); put such text on a panel.

## Added 2026-12-27
- American spelling on screen: us.js turns British spellings into American ones in everything the app shows, map labels
  included, and keeps names from the books as printed (Greystaff, Harbour Street, the Green Sceptre, book titles). New
  words go in its list; internal names in the guides stay as they are so saved games keep working.
- Map labels are measured in the app's own fonts (IM Fell English, in tests/fonts): no label may cross the frame of a
  plan, no plan box may lie over another, every label stays in the plan its place is in, and the compass and scale bar
  stay clear of the plans (tests/maps/finish.sh after any map is drawn or redrawn).
- No card may show "undefined", "NaN", "null" or "[object Object]" (gate step 3i, every engine).
- Lone Wolf books are the Project Aon editions: "Your book" opens the section on projectaon.org.
- Every guide's source files live in the repo under tests/tools.
