# Voyage of Terror (GrailQuest 4): how the guide was built

- Source: the re-typeset text edition, like GQ1-3 (the text layer is the page). Sections cut with parse.py; all 203
  found in order, plus the bribe stars in the headers (57 **, 67 **, 80 *** each, 87 *** each, 101 *). Spot-checked
  against the rendered pages (section 170 on page 86, Plan 2, the cave diagram at 48, 117-119).
- Every "turn to" in the text has its target in the guide (number check script in NOTES history). The differences are
  all explained: deaths go to 14 through the fight or a death step; Plan 1 and Plan 2 rooms are reached through the
  plan (the book: "try any other section on Plan 1", "consult your Plan"); island returns go to the island's landing
  (at12, at109, at118, at122, at137 ...), each with the Sea Chart; the siren (116) on every new section of Maiden Call;
  the caul's rescues (63 -> 21, 95, the lost-island current).
- Start: Merlin Calling, then 1 (rules, for new players) or 2. Pip wakes on the Argo (40) without EJ.
- The Sea Chart (inside back cover) is a real map: two dice, 5 or more and you arrive; 2-4 is Cross-Eyed Navigation
  (Appendix III, one die, six places), after which you go on to your chosen island. The folding boat sails to the
  nearest island by chart distance with no roll (the book gives no distance rule; nearest on the printed chart).
- Engine additions in gqg.js (gq1-3 sims and golden paths pass on it): repeatHalf (a foe killed before comes back at
  half its LIFE POINTS after a death, as the book says), firstStrike (the crossbow), foeAdd, ask/askRes for rolls in a
  fight (Greek armor shattering, Dragon's Teeth germinating, the crystal knife against the Mummy), afterStrike, shop
  groups and limits (the weapon store: one of each), steps on death.
- Engine fix: a knock-out of Pip counted as a fight won (fightEnd tested a truthy value). Now only a real win counts.
  The gq1-3 winning paths were found again with the fix.
- Hooks: the crossbow (first strike, hits on 3, 15 damage, bolts), the poison stiletto (2 more every round), Greek
  armor (2 off every blow from the second piece; shatter rolls at 12/11/9), Vulcan's breastplate (two blows stopped,
  then 4 off), the Wallbanger Ritual (half your LIFE POINTS, six rounds paralysed, then every second round), Dragon's
  Teeth, the Illusion, the siren's singing, the shadows, the Battle Royal at 113 (Pip takes Pirate 1; the thirteen
  Argonauts, armed if you found the weapon store, fight the other nine a round at a time), Gopi Krishna the mongoose,
  the ten golden keys, the egg, the Mummy (-5 to hit, poison after his first touch).
- Rulings: r24 (level LUCK throws at the needle trap: throw again, or as if higher); r88 (swimming out to the sheep:
  the book prints 64, a food store on the Argo; 46 is the dive into the lake).
- Design decisions where the book is silent: the cell at 114 is on the Maiden Call jail; an equal lock throw at 114
  gets one more try; equal throws dodging the purple light at 155 throw again; Plan 2 room 104 links to 160 ("return
  to 160"); the Shipwreck Island layout follows the directions given at 39 (castle, farm, village, cottage, well, lake).
- Checks: simgq (every section, random play, with random rulings and long walks): no errors, nothing stuck, every
  section reached. Golden path wins at 203 in 241 taps (staged, with reseeds). t/unit.js: 22 checks, all OK. Browser:
  golden path replayed tap by tap at 1200 and 420 to the win; random walks at 1200 and 420: no page errors.
- Map (gq4map/place.py): the Sea Chart with every island where the chart puts it and the Argo at sea; plans for the
  Argo (Plan 1 and the upper deck), Avalon, the Dreamtime, Demondim Isle, Shipwreck Island, the moated castle (Plan 2),
  Maiden Call, Lost Island, Dragon Island, Skull Island and the Five Fingers. Jumps only where you are carried, fall or
  are taken by magic. 0 problems, 0 crossings, 0 label overlaps.
