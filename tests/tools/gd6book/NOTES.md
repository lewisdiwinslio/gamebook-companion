# Castle of Lost Souls (Golden Dragon 6): how the guide was built

- Source: the same re-typeset text edition as GD3-5 (Type 1 fonts drawn from the text layer; the only images are the
  illustrations), so the text layer is the page; spot-checked against the rendered page (sections 61-65). Sections cut
  with mkcols.py/parse.py; all 309 found in order. Every "turn to" in the text has its target in the guide; the only
  differences are targets reached through hooks (33, 53, 77, 198, 250, 268), the blue potion (281 → 95 is a Character
  Sheet use, +6 VIGOR, never in a fight) and ruling r62.
- Kit from the Character Sheet and the Background: sword, lantern, tinderbox, dagger, bow and seven arrows, 30 Gold
  Pieces, and Elvira's tear from Jasper. Four pre-made heroes from the book's own name suggestions.
- Engine additions in gdg.js (safe for gd1, gd3-5; their sims and unit tests pass on it): plusRound, firstMod,
  foeDmg hook, person fights (F.slew for 82), hitCheck with failFn (the Undine's PSI drain), row flags (the cobra's
  bite), afterFight (blood thinning), roll and fight acts (Luck Charm, Potions of Strength and Dazzling Speed).
- Hooks: mists take and return the quest items (158/30), dice against VIGOR (53, 250, 268), the lost item at 76,
  the cock fight (77/99/247), the volley (198), swords bought, lost and broken (148, 174, 265, 280), the catskin
  pouch, the bribe, the genie's wishes, the cutpurse. The Salve of Healing has four uses.
- Ruling r62: sections 9, 55 and 69 send you to 62 with no other way on, and 62 lists only the clover, the tear and
  the crystal ball; with none of them, default = trudge on to 84 (where the clover and tear lead), or the adventure ends.
  At 194/232 with nothing left to try, the hole kills you (the book: "You cannot escape").
- 258 → 81: the Dwarf's surprise (2 off your first roll) only when you came through 258.
- Checks: simgd (every section, random play, and with random rulings and long walks): no errors, nothing stuck,
  every section reached. Golden path wins at 309 in 154 taps. t/unit.js: 22 checks, all OK. Browser walks at 1280
  and 390: no page errors.
- Map (gd6map/place.py): Lynton (the inn off the market square with its beer garden, Hrothgar's house, the Faze
  mansion, the weaponsmith by the town gate, the tournament field, the fete outside the south gate); west over the
  toll bridge, the ridge above the valley of the idol and the shrine, the robbers' road and the convent, the Mungo
  Hills (Garl's hut, the ledge, the stream, the lion, the goblins' fork and the trail to Dragonbreath Canyon), the
  moors of Bosh to the castle gates. Plans: the castle's ground floor and dungeon; its upper floors and the tower.
  Falls (the torch hatch, the mirror maze) and the lift out of the maze are jumps. 0 problems, 0 crossings, 0 label
  overlaps.
