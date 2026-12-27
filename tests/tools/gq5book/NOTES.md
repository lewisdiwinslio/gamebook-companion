# Kingdom of Horror (GrailQuest 5): how the guide was built

- Source: the re-typeset text edition (the text layer is the page), 115 pages. Sections cut with parse.py, which
  also reads the bribe headers "16**B(each)" and "120 B (Special)". All 181 sections, the back matter (Pip
  Triumphant, Running, Enemy Statistics, Merlin's House, the Dreamtime, the 33 pieces of equipment and the 26 magic
  items with their instructions), and the four maps (the Fairy Kingdom, the City Plan, the Giant's Dance, the magic
  door) were read on the page images.
- Every "turn to" in the text has its target in the guide (number check): the only differences are the plans (the
  Giant's Dance, the City Plan), the Running table, and deaths through fights.
- Start: Merlin calling, 1 (rules) or 2, then the wicker hamper (3). Excalibur Junior is with you; nothing else.
- Merlin's House: from 28 on, a Quest Journal button rolls one die whenever you are choosing where to go (never in a
  fight): 1 death in the basalt, 2 the equipment store (two items a visit, marked off for this life), 3 the magic
  store (one item a visit, chosen by name alone; its instructions and uses are shown once you have it), 4 a safe
  sleep, 5 nothing, 6 half your LIFE POINTS. You are set back exactly where you were. Section 28 says "one thing at a
  time" but Appendix III gives two items from the equipment store: the guide follows the appendix. At 11, with no
  rations, you must keep rolling until you get rations (or die), ignoring everything else, as the book says.
- Codes: Code 1 is Atbash. The Giant's scroll says to go to forty-three; the magic door spells ONE HUNDRED SIXTY
  SEVEN. Code 3 (the parchment at 106) says to take the lead ball in your left hand and go to eighty-eight; the
  message at 156 says your escape lies at nine. These, and 43's "reverse the numbers of the mounds" (15 -> 51, the
  right one; 26 -> 62, the wrong one), are number entries: the guide never shows the number.
- The Fairy Kingdom: the Sphere of Warning stays with you even in death. The scorpion's poison takes 2 LIFE POINTS
  every new section until you munch yarrow; the Mountains of Madness make you miss every second blow for three
  combats; the numb leg from the Dreamtime makes you miss every third strike for three sections.
- Scroghollow City: with a nude face, one die before every section in the city; 1 to 3 is a patrol of one die's
  dwarves (fight to the death, a 200 fine, or Court). The book gives no patrol stats: they fight like the constables
  of 154 (15, hits on 5, +2). The Court roll asks for "10 to 12" on "the die": the guide rolls two dice, as 154 does.
  Banned from a section, you must visit another first. The false beard (Merlin's store) ends the patrols.
- Fights: Fred, the Thunderbolt, the Kangling, the Dragonfire pills, the crystals, the Sleep Globe, the Lightning
  Wand, the Fireball, the Orb, the Psionic Helm, the Sanctuary Scroll, the Seeker Needle, the Xerox Copy, the Eye of
  Horus, the Pointing Bone, the Death Mask (not against the Brigands), Smarm Oil (asks your sex the first time), the
  Mask of Friendship (not where the book says even magic fails), the Vorpal Sword (natural 11 or 12 kills; EJ sulks
  one, two, three fights), the bolt through your neck (a 12 thrown at you kills the thrower), the Resurrection Wand
  (9 or more on two dice when you are killed: the section starts again). Magic on the Berkwaddle needs 7 or more.
  Each witch fights in her own way; a Friendly Reaction is possible with one witch only. The Borfax submits at 65
  lost; kill it and Ben goes berserk. Fights the book does not give stats for (the peasants, the patrol) use the
  nearest stats the book gives.
- Rulings: r14 (start again at 3, or at the fork 50), r38 (south of the salt flats: 53, the river, or 153 as
  printed, which is inside Scroghollow), r120 (the Fiend's 500: a payment, or a bribe roll).
- Map (gq5map/place.py): the Fairy Kingdom as the map on page 217 draws it, every place where the book's directions
  put it, walked as dashed tracks over open ground. The book says reality there is not consistent, and its
  directions cannot be drawn without tracks crossing (the graph of moves is not planar): tracks cross only in the
  open Wilderness, and a move whose place lies more than 60 degrees off the book's direction, or far beyond one
  step, is drawn as a shift (dotted). Plans: Merlin's house on the Tor, the Roman road, the Giant's Dance, the City
  Plan (streets as the map shows them), Merlin's House by the die, the Dreamtime.
