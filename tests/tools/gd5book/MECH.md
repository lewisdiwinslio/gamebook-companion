# GD5 Curse of the Pharaoh: notes across compaction
- Kit: sword, half a stone tablet, torch, 30 GP. Plain GD rules.
- Defs written in /tmp/gd5/w/s.js (1-50 so far). Hooks used: staffBolt {n} (staff charges; 8 uses last bolt -> staff
  gone; 30 leaves one), stash (24: hide all items but sword, torch, tablet behind the tree; later recover?).
- 11/23 Jaguars: fights carry 'jag' from 125 (first fight, winAt one).
- defs 51-100 written. New engine needs (dev /tmp/gd4/gdg.js): fight stopAt (63: win when foe vig <= 3), youBelow (87:
  VIGOR under 6 -> lose path 144). Hooks: shop (65 Ahmed: gloves 5, levitation 5, water bottle 5, 2 swiftness 2 each,
  carpet 5), swift2 (77: two potions -> 293 give one, else 196), test 'swift2' (two potions).
- 78 Worm fight from carry 'worm' (find the first worm fight). Staff bolts: 3 at most? 100 uses 3, 8 uses 2, 30 one.
- 125 first jaguar only hit by 8-12: row {foeI:0, n:3}? simpler: fight the two in turn: first jaguar 9 then 23 second 12. Fix: 125 single foe Jaguar 9 with 2-3 6 / 4-7 3; win 23 (second jaguar 12).
- defs 101-200 written. Hooks so far: staffBolt{n}, stash (24), stashLost (191: hidden gear gone), shop (65), swift2
  (77), gamble (127), double (136 mirror image: two of every item), loseGold (144), offer (173: place an item on the
  altar), bet (178: stake 20 at 2-1, settle on winning at 259?). Test 'swift2'.
- 154 Worm: row 3-5 goes to 78 with carry 'worm' (from:'worm' at 78).
- 165: complete tablet or two halves -> 221. 79/270 make the complete tablet (find where the other half is had).
- defs 201-250 written. More hooks: staffSet{n} (206: staff with 2 bolts), vigTest (220: two dice <= VIGOR -> 150
  else 95, uses sf.v220), offerBos (248: give one of rope/flute/key/eye). 224 mirror box: f:mirror. 214 row 11-12
  immobilizes the crocodile: fo(99).
- 179 option 'pick up wine and an apple' has no number in the text: guide uses 74 (CHECK PAGE IMAGE).
- staff bolts: 206 gives 2; 30 & 239 use 1 each; 277 must offer 100 (3?), 8 (2), 231 (1) by bolts left.
- defs 251-301 written. hooks: mirrorBox (281), mirrorFight (252), staffAsk (277: 3->100, 2->8, 1->231), betWin (259: settle bet), hadUrn flag set when you take the urn (88/116) - ADD flag in 88/116.
- golden /tmp/gd5/golden_gd5.json PASS 134 taps; unit ALL OK; sims clean; 179->74 book misprint (page image has no number).
