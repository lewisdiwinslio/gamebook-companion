# The Lord of Shadow Keep (Golden Dragon 3): how the guide was built

- Source: the PDF is a re-typeset text edition (its pages are drawn from its own text layer), so the text layer is the
  page. Sections were cut from it with mkcols.py and parse.py (headers are the column-centered numbers; the first one
  after "TURN TO 1" is section 1). All 300 sections were found, in order. The typesetting carries a few OCR slips from
  the original ("Ore" for Orc); none touch a number: every "turn to" in the text matches a target in the guide.
- Steps are written by hand in w/s.js (one def per section). b/head.js holds the helpers (from gd1) and PG (section to
  PDF page); b/tail.js holds the hooks and the book object. build.sh joins them into books/gd3.js and checks every
  target, every hook, and that every section is defined.
- Engine additions in gdg.js (used here, safe for gd1): fight rows {die:'...'} (slain outright), {fn:'hook', what}
  (a row that does two things), {you:n, psi:n}; fights with rounds:N and after:[steps] (Darkrobe at 139 and 277, two
  rounds then on to 298, his VIGOR carried into 157 and 272); book.fmod (the Gauntlet of Weakness, −2); book.uses (the
  healing scroll, read from the Character Sheet between fights).
- Hooks: gamble (86), toll/tollBack (50, 120), charon (221), egg (113), pw (182, the password Shadows), mark/rat (185:
  bitten → 297, unhurt → 91), shock (176), asp (137: a second bite kills), ghoul (240: four wounds paralyze → 255).
- Rulings: r136 (no section lets you wax your armor; 136 asks if you did), r199 (the free blow at the Dwarf names no
  damage).
- Checks: simgd (every section, random play; and with random rulings and long walks): no errors, nothing stuck, every
  section reached. Golden path (simwinK, WAY 271,211,50,202,47,284,140,170,217,267,160, pregen 3) wins at 300.
  t/unit.js: gamble, toll, Ghoul, asp, rat, Darkrobe carry, gauntlet, shock, scroll, password, egg, Charon, Ruffians.
- Map (gd3map/place.py): the land from the forest road north over the River of Death (ferry or toll bridge), the
  swamp causeway, the Knight's Rest and the crag; then two plans of the Keep (the courtyard, the three ways in and the
  lower Keep; the upper Keep). 0 problems, 0 crossings, 0 label overlaps. Browser walks at 1280 and 390: no errors.
