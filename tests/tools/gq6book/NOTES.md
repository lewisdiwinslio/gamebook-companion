# Realm of Chaos (GrailQuest 6): guide and map notes

Source: the PDF scan (107 pages, text layer). Sections 1 to 221, PIP TRIUMPHANT, the Dreamtime (pages 199 to 201),
the Glastonbury map (page 202), the Astral Plane picture and Key (page 203), the Castle Plan (page 204), the room of
section 180 (page 205), and the plans for the Spook Basher and the Prehistoric Creep Machine (pages 206 and 207).

## Checks against the page images
- Every "to N" / "at N" number on pages 4 to 95: an independent OCR of the page images (tesseract, 200 dpi) against the
  text layer. Two differences, both OCR noise (a missed repeat on page 60, a stray "at 9/9" on page 42).
- The puzzles, on the images: the Nerd's form (8, Atbash: say GOBBLEDYGOOK and turn to 13), the portable hole cut-out
  (21: THIS GOES TO TWENTY FOUR, so 24), FREDA's lock (78: F6 R18 E5 D4 A1 add to 34, plus 100 = 134), the clue
  numbers at 136 (THIS CHUTE LEADS TO FOURTEEN, reversed), the parchment at 114 (GONE TO FOURTEEN, reversed), the
  Nomart's clubs at 170 (THIS IS NOT A USEFUL CLUE), the two Weather Machines (DEAD CENTRE / CENTRE FORWARD: the centre
  lever at 151; NONE LEFT / LEFT OUT: the left lever at 181). The guide asks the reader for the number at 8, 21 and 78.
- The Astral Plane picture: 24 spheres. Every unlettered sphere is fixed by the paths its section names, and every
  path in the book matches a line in the picture, with two exceptions (rulings r124 and r178). The Key lists H (143) but
  the picture does not letter it: it is the sphere joined to 184 and 170.

## Rulings
- r14: what you keep when you restart a sequence after a death (default: everything; or only EJ and the jacket).
- r16: Honest Albert's numbers are not printed (default 30 LIFE POINTS, 6 to hit, +3; or no fight).
- r34: leaving Glastonbury from the map (default: the Road to Tor, 32, and Cadbury Hill, 17).
- r124: the Kootbraker's paths (default: as the picture, 138 and 146; or as printed, 138 and 133).
- r149: the vampire butler's damage is printed as a bare "+" (default: dice damage only; or +3).
- r163: the northern west door of 163 (default 180, as 154 says; or 189 as printed).
- r178: west from 178 (default 215, the picture and 215's own path; or 164 as printed).
- r216: the Universal Key at 216 (default: not needed, as printed; or needed, as Kran says).
- rAlly: whom enemies strike when Clarence, the Green Dragon or Lizard Men fight for you.
- rD5: the dragon's egg doubling past the starting total.
- At 162 a Pathwalker score before you are in any sphere: you roll the Key again for the sphere you arrive at, keeping
  two paths (the section says the abilities are used "when you arrive in a sphere").

## Mechanics
- First strike: two dice each, the higher total (rules, section 1). Engine: book.firstDefault 'roll2'.
- Section 14: restart at the start of the sequence where you died (Glastonbury 34, the road to the Castle 17, the cave
  60, the dungeons 95, the Throne Room 118, the marsh 32, the Astral Plane 162) or at the very beginning (2). Enemies you
  killed stay dead (the Repeat Journeys rule): the engine's ghost message is replaced by book.ghostMsg; the Wyrm stays
  dead at 32. A bribe does not count as a kill (book.bribeNoKill).
- Fights with their own rules: the Loch Duckpond Monster (one blow decides), Honest Albert (koBelow 15), the monks
  (surrender below 5; a kill brings the lightning bolt), the rat's poison, Fungoid Zombies' strangling 12, the Squand and
  the Crawman/Namwarc (two strikes to one), the Hoopberk's egg, the Mervillion's breath, the Spooks' paralysing 12 and the
  Spook Basher, the Vorpal Bunny's 6 or 12, the plateau's 5 or 7, the Pondifilous Maximus (hits add), the vampire's 12
  (and 15 less next incarnation) and the stake, the Seventh Sister's 12, the Grunweazel's Fireballs (12 flat, halved by
  the Bonkers Helm; nearly invisible without it: 6 to hit).
- Companions: Clarence (stops at 5), the Green Dragon (three calls; one die then a higher die), Lizard Men from the
  Dreamtime. Fungoid Rot (a PERMANENT LIFE POINT a fight), the fungoid disease of the Dreamtime (1 a section), the
  Minor Amulet of Destruction (+5 on the first blow, four fights), the Healing Wand (a 6 is fatal), the horrorgem, the
  white pill (183, now or later), the Amulet of Sarabanda (wear or carry), the Spook Basher and the Creep Machine (made
  by the reader from the plans in the book; the Journal has a button for each).

## Map
- Avalon: the village from page 202 turned north-up (the page prints north to the left), measured from the page image;
  the Road to Tor leaves north-west to the lonely road of 13 and the marsh. The book gives no bearing for Cadbury Hill:
  it is placed at the end of the main road out through the Gatehouse.
- The tunnels and the two Camelot floors on squared paper from the directions; the Castle from the plan; the Astral Plane
  from the picture. Jumps (dotted): the two levers, the mystic word, the pill, the Helm that vanishes you, the Key.
- Checks: checkall 0 problems, no road crossings, no crowded labels.

## Winning path
tests/golden/gq6.json: 313 taps, staged search, no deaths: Merlin (Stake, Talking Head and four more), Castle 17, Acton
70, the secret way 60, the tunnels, the pit at 93 into the dungeons, Kran's Universal Key, the potions of cell 6, the
guards, 128, 154, the room of the purse (past a Karate Kat), the pill to the Throne Room, the stables and the Shield,
out by 199 to the Tor, the Wyrm, the stones, the Astral Plane: the Helm at 189, the Amulet at 168 (Spook Basher), the
Weather Machine's centre lever, the forcefield at 202, the Seven Sisters and the Phantom Grunweazel at 218.
