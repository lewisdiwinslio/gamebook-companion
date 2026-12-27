# Kingdom of Horror (GrailQuest 5): work in progress, not yet in the app

Done:
- Read all 181 sections and the appendices (Running, Enemy Statistics, Merlin's House, Dreamtime, the 33 pieces of
  equipment, the 26 magic items and their instructions). Working notes in MECH.md.
- Sections cut with parse.py (handles "16**B(each)" and "120 B (Special)"). All 181 sections are in src_a to src_e,
  plus mh1-mh6 (Merlin's House by the die), the Dreamtime and 14. build.sh builds gq5.js and checks every target.
- Decoded: Code 1 is Atbash (the corpse's parchment, the signpost, the Giant's scroll = "go to forty thrd" -> 43,
  the magic door = ONE HUNDRED SIXTY SEVEN -> 167). Code 3 (106) = "leave this place: take lead ball in left hand
  and go to eighty eight" -> 88; 156's message in Code 3 = "your escape lies at nine" -> 9. These are number entries
  (secret steps), with 43's reversed mounds as 51 (right) or 62 (wrong).
- Engine additions needed (gqg_gq5.patch against the GQ4 engine): secret alternatives (st.alt), shop stock
  (o.stock) and per-visit limits (st.perVisit), shopKeep (items stay marked off between visits), peace steps after a
  bribe or Friendly Reaction (st.peace), bribe amount and a thing the bribe needs (st.bribeAmt, st.bribeNeed).
- Rulings: r14 (restart at 3 or at 50), r38 (south of the salt flats: 53 or the printed 153), r120 (the Fiend's 500).
- Checks so far: simgq (random play from every section, and with random rulings): no errors, nothing stuck, every
  section reached. t/unit.js: 27 checks, all OK. Number check of every "turn to" against the guide: all differences
  explained (plans, the Running table, deaths through fights).

Still to do:
- Winning path (simwinQ_gq5.js has the pick5 director: Merlin's House trips for the raft tools and the false beard;
  stage it: 50 -> 100 -> 128 -> 90 -> 72 -> 6 -> 105 -> 22 -> 58 -> raft -> 91 -> 85 -> tokens -> 153 -> 171).
- Map (gq5map/place.py): Fairy Kingdom from the book's map, Avalon, the Giant's Dance ring, the City streets, Merlin's
  House and the Dreamtime. The Wilderness directions are not consistent (the book warns of it), and the first layout
  has 87 crossings; nudge.py shows they are structural, so the Wilderness needs a better plan before it is drawn.
- Page check against the images, browser walks, NOTES.md, then the gate and deploy.
