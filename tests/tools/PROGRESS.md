# Read-through progress (every section vs page). Tools: /tmp/rt/desc.js (guide steps -> text), /tmp/rt/rtsheet.py (page + steps sheets)
# Findings per book in /tmp/rt/<key>.fix.txt; apply after book done, rebuild, re-run sims, map checkall.
ff7: sheets /tmp/rt/ff7/s00..s80; read through s14 (sections 1-75)
ff7: DONE all 400 read; fixes 68->278, weapons literal + rulings (wpn, charm, helm, sack); map bore fixed
artifact base_version now 1797818835-d70f; commit fa932dd. Next: ff6 read-through (/tmp/sor/ff6s, /tmp/ffw/ff6)

## Chasms of Malice (ff30) guide + map
400 sections. Image-only spread PDF (sections on page images 28-243; images 83-84 repeat 81-82 and are skipped); headers placed from the header crops by hand (known.json) and 27 found on the pages. Every section written from the page images on 26 full-section sheets. Rules: no potion; Tabasha the Bazouk nine times (a meal of Provisions at any choice, one restore of the Skill or Luck chosen before setting off, and every use the book marks), none after 364; Fuel and the Everlasting Wood; Sensefight (-2 Skill in blind fights without it); One-Strike Combat (two dice each, no Skill); Secret Cyphers typed as numbers (399 explained by call and return from 72, 294, 322); the seven Khuddam crossed off and Orghuz fought once per Khuddam left (once only if the Sword was tempered at 61); the Feelbrethren Ring and the Spell of Life as fight actions/hooks. Two figures cut off at the gutter are ruled (Griffkek Stamina 12, Long-fanged Ghoul Stamina 8). Recorded path from the start: the Heartflame, Fellscar Crags, the Lands of Malice, the tower, the mirrors and the lethal blow at the left knee (STRONG=1). Map: the Chasms from Gorak to the tower of Orghuz, with plans of the Caves of Minosaddurr (laid out from their compass exits on a diagonal grid) and of the tower (tools/ff30map). cross 0, checkall 0, labels 0.
Also fixed: the rulings of FF23, FF25, FF28 and FF29 were written as plain notes, which the rulings panel drew as empty choices; they now open each book as "How this guide plays the book" notes, and the gate checks every book's rulings are well formed (3h).

## Midnight Rogue (ff29) guide + map
400 sections. Image-only spread PDF (sections on page images 28-240); headers aligned with force.json (2, 4, 7, 39, 63-71, 77-82, 225 placed by hand). Every section written from the page images on 26 full-section sheets and every turn-to compared with the OCR. Rules: three Special Skills chosen at the start; the rope and grapnel, footpads' rags, black hooded cloak and lock-picks stand in for Climb, Sneak, Hide and Pick Lock where the book says; a six-item backpack (Provisions and potion count; sword, clothing, money, lamp, torch and tinder-box do not), with a choice of what to leave when it overflows; one potion. Book hooks only: the three clues at 284 (house 335, Guild 90, Noose 289 make 392), bribes by number and die (195, 327, 345), darts with Luck halving, rolls against current Stamina (56, 285), the shadow fights, the Skeleton Lord's +1 after a hit and his sword's, the Scitalis' coils, the Giant Spider's first fend, the Possessor Spirit's Luck drain, the Footpad's double 1 and the broken sword, escape from the guardsmen after a round without loss, the Poltergeist rounds, Brass's house re-entry at 276 and the flights that shut it. Recorded path from the start with Pick Lock, Spot Hidden and Pick Pocket: Bargo's rope, Madame Star, the Guild desk, Brass's safe, Barrow Hill, the Skeleton Lord's sword, the map, the obsidian disc and the fake gem (STRONG=1). Map: Port Blacksand from the Noose and the Market Square to the Field Gate, Thread Street, the two houses and Lord Azzur's palace, Barrow Hill outside the gate; plans of the Merchants' Guild, Brass's house and the passages under the barrow (tools/ff29map). cross 0, checkall 0, labels 0.

## Phantoms of Fear (ff28) guide + map
400 sections (plus a second paragraph 2, called 2b). Image-only spread PDF (sections on page images 32-273; images 255-256 repeat 253-254 and are skipped); headers aligned with force.json; every turn-to and stat line checked on 19 line sheets and full-section crops. Rules: Power 2d6+6, may exceed Initial; each spell costs 1 Power and is offered only where the book offers it, none after 259; one potion; no Provisions at the start, foraging at 50 returns to the noted paragraph (call/ret). Book hooks only, no engine edits: dream combat (2-7 lose 2 Power, 8-12 the foe loses 2) with the book's Power restores, Morpheus's three servants then Morpheus himself (Skill 8, Power 20, stop at 2 or 1 to 250), Ishtra in the dream (Skill 10, Power 21), the Angaroc, the eagle, the six chasms, the gullet parasites, the numbered doors (roll a double), the artefact total at 346 (antler 12, branch 22, crystal ball 30, amber 20, ice 33, bowl 9 = 126), the Trial of Ghosts (route totals 205), the Pixies' rhyme (32 words), the * and # flips between worlds, the Weevil Man's armour, the Bhorket's two rounds, the Ogre's double 6, the scorpions' poison, the Pixies' net. Recorded path from 350 with Power 24: through the Sphinx, the bone cave, the Troll and Ogre, the corridors and the numbered doors to the cave of nightmares, Morpheus spared and Ishtra beaten in the dream (STRONG=1 START=350 FLAGS=pw=24|pwI=14). Map: Affen Forest round your village with Lake Nekros to the east, the routes north, south and west, the range of hills with its caves and tunnel, the valley of the stags, the enchanted glade and the blighted forest to the Gate of Ivory; plans of Ishtra's tunnels and his dream world (tools/ff28map). cross 0, checkall 0, labels 0.

## Beneath Nightmare Castle (ff25) guide + map
400 sections. Image-only spread PDF (sections on page images 25-261; images 83-84 repeat 85-86 and are skipped); headers aligned with force.json; every turn-to and stat line checked on 19 line sheets and on full-section sheets of all 400 sections, with crops of every doubtful line. Rules: Willpower 1d6+6, tested like Luck (below 6 and a failed test drives you mad); no Provisions or potion at the start; the jeweled ring in your belt. Book hooks only, no engine edits: Willpower (wpTest/wpLose/wpGain, the Talisman's +2 at 389), the Ordeal (eight dice under Willpower + Stamina), eight dice under Skill + Stamina (159, 215), five dice under Skill + Luck (345), three kicks (349), the special weapons (Trident +2 Skill, 2 extra damage to humans or 4 to anything else, 5 more against Xakhaz; mace -1 Skill and 4 damage; Ice Sword +2 Skill and 1 Stamina; Runic Axe +2 Initial Skill and no Escape), the Talisman of Loth (-2 Skill, -1 for some foes, drains the Luminous Warrior 1 a round), the Vitriol Essence (wound sends you to 351 or 230, at 2 Stamina to 112), the Vlodblad's growing Skill, the 6-point gap with the sentry (74), zombies and the skeleton at half damage, the young man's dazzle after round one, the wine (Skill -2 until you eat), the appetite potion, the Blood-Lurcher tentacle growing into the Kiss of Death, the keys and doors in the dungeon passage (each door once), Orcsbane stew, the Gamine Thief and the Page-boy Gnome's one round. Rulings list the stamina figures lost in the binding of this copy (186, 204, 224, 241). Recorded path from the start: STRONG=1 WAY=14,251,391,288,389,271 (the spear-head, the Trident, Senyakhaz, the mirror to Xakhaz and 400). Map: Neuburg inside its walls from the market-square plan in 137 (Bridge Street north, Fish Street and Shivering Lane west, New Wall Street east to the East Gate), Castle Hill with Huw's temple, the Keep's gate, courtyards and baileys, the walled garden with its towers and statue; plans of the Keep's halls and Senyakhaz's rooms, the dungeons and cellars, and Xakhaz's mirror-world (tools/ff25map). cross 0, checkall 0, labels 0.

## Masks of Mayhem (ff23) guide + map
400 sections. Image-only spread PDF (sections on page images 26-210); headers aligned with force.json; every turn-to and stat line checked on 16 line sheets and crops of every doubtful line (OCR misreads fixed from the images, e.g. 5 press on 138, 13 stay 148 / east 62, 26 mirror 58, 124 to 313, 157 to 216, 189 lucky 31, 261 orb 320, 302 to 75/116, 345 left 187, 378 1-3 to 146, 387 otherwise 37). Standard rules: ten meals, one potion. Book hooks only, no engine edits: the royal helmet as an item (stolen at Hever's castle, lost on the river rocks or the bridge; 320 reads it); companions and tribesmen counted (166, 173); hands tied; Horn of Hever (fightAdj: -1 to every foe's Skill unless the book says not); one magic-weapon bonus (Wight's sword or the magic bow); rotted flask and the cold (eatAny 3); Canches' shop (returns to 236, 323 or 336); the Doragars' hoard (take three); the Tiger hunt on the 8x12 grid (240: eight turns, hounds then Tiger, the pit at C9, rulings listed); the hounds' first wound (371) and the four-round limit (348, spear broken, claws 4); the Ice Hulk's first lost round (392, Stamina kept); the Pygmy Orc's five rounds (129, Stamina kept); the Chimera's breath; burning brands (207); the snow-shoe tribesmen sitting out a round (282); two tentacles at once (330); fisticuffs (312); ants' treasure (304); number puzzles 208 (8 seeds x 11 dragons = 88), 22 (page 208), 387 (orb 21 + sceptre 1 = 22), 258 (the traitor's paragraph, 40). Recorded path from 178 (Fallow Dale) through the Tiger hunt, the bush-fire, the river, the orb, the two oaks and Vashti, the mountains, the Golems with Galrin and Morgana to the traitor and 400: STRONG=1 EPS=0.03 START=178 FLAGS=galrin|comp=0 INV=Iron Sceptre|Rope WAY=333,168,10,161,387,88,256,400. Map: Arion and Lake Nekros at the foot (east hills with the Blackhearts, the mist, the Wights and the ruined mine; Affen Forest with the Spriggans, the Wood Elves and the Tiger), Fallow Dale and Hever's castle, Pikestaff Plain, the moorland with the ruined village, the farm and Canches' three meetings, the bush-fire and the canyon with its waterfall and pool, Marsh Vile and the Juja, the foothills and the two oaks, the passes of Krill Garnash; plans of the copper mine and Morgana's domain (tools/ff23map). cross 0, checkall 0, labels 0.

## Trial of Champions (ff21) guide + map
400 sections. Image-only spread PDF (sections on page images 26-207; image 180 repeats 179's page and its copy of 347-348 is the one used); headers from band detection plus hand-checked positions in force.json, all 400 checked on contact sheets; every turn-to and stat line checked on 15 line sheets plus crops of every doubtful line and every fight's win line. No Provisions and no potion. Book hooks only, no engine edits: gold rings counted (fn ring; 11, 125 and 345 read the count; the Black Imp empties the pouch at 199), the flogging flag (+3 to the race rolls), the Trialmaster's and Lexus's number puzzles (fn riddle: chests 25; squares sets 249, 358, 176), the tug-of-war (onRound tug, no Stamina lost), the two-headed dog (two heads with one Stamina; you must beat both), the Bone Devil's fear (preRoll), the Giant Spider's five rounds and the rats' bite (onRound, Stamina kept), Bloodworm bleeding, Tentallus (win one round in three), Fire Demon and Hellhound extra dice (postRound), Skeleton King (1 damage unless you carry the hammer), Flesh Grubs (onEnter: -1 Stamina each new section). Full play needs all nine rings and was not won in 52,000 strong-hero simulated runs (the book is that hard), so the recorded path starts at 362 after the Trialmaster with that point's rings and items: STRONG=1 EPS=0.03 START=362 FLAGS=rings=5|magicSword=1 WAY=60,180,282,90,394,53,262,149,314,238,125 (win at 400). simwinS FLAGS now take k=v. Map: Blood Island's cell and arena at the foot, the labyrinth at Fang from its southern entrance, west and east branches, north to Lexus and the exit (tools/ff21map).
## Sword of the Samurai (ff20) guide + map
400 sections. Image-only spread PDF (sections on page images 24-260; 169-170 are duplicates of 171-172 and are skipped): OCR + header alignment as for ff19 (tools/ff20book, force.json); all 400 headers checked on contact sheets, every turn-to and stat line checked on 18 line sheets plus crops of every multi-foe table and every doubtful line. Book hooks only, no engine edits: Honor (flag hon, 0 sends you to 99 from wherever you are), the special skill (Iaijutsu first-round win, Ni-to-ryu second strike, Karumijutsu, Kyujutsu with the four arrow kinds counted), the katana and wakizashi kept or lost, the riddles (number entry; simAns for the sims), the charcoal-burners (first kill unhurt -> 347, else 365), the undead Samurai and the Dai-Oni keeping their Stamina between fights, Gargantus's ruby bolts every third round, Ikiru's three hooks (Lucky strike 235, drain 47, web 109), the allies from the Planes at the Place of Battle. Rulings: nito, armor. Golden STRONG=1 EPS=0.05 WAY=52,368,234,172,206,152,298,199 (win at 400). Map: Konichi in the south, the west way by Hachiman, Tsietsin's lands and the Forest of Shadows to Hagakure Bridge and the mountains; the east way by the charcoal-burners, Ginsei, Kanshuro, the Black Elk, the Kappa's ford, the Groundhog and the Spider Fens; Lord Tsietsin's castle, the Tourney of the Planes and the Enchanted Garden as plans beside the map (tools/ff20map). 99 (no Honor left) has no place: you stay where you were.
## Demons of the Deep (ff19) guide + map
400 sections. Image-only spread PDF (pages 1-227 = sections; images after 235 are back matter): OCR + header alignment as for ff14 (tools/ff19book); all 400 headers checked on a contact sheet, every turn-to and stat line checked on 16 line sheets plus crops of every multi-foe table and every doubtful line (crop.py). Book hooks only, no engine edits: the Lucky Charm (one use, LK and fightActs), the Sea Hag's curses (onWound), the Dolphin beside you against the Shark (preRoll sharkPick, postRound dolphin, Dolphin 10/9), the pirates two at a time (onRound relay), the Sea Snakes' Luck rule (snakeLuck), the Clam holding you at 123 (fightActs: free yourself, then escape), the Sea Ogre keeping its Stamina between fights (onRound ogreRec, 109 = left + 4), Toolfish shop and leftovers, the pearl army (100: 2/4/6/8+). The magic word at 358 opens only after Greylock tells it (175). Golden STRONG=1 EPS=0.05 WAY=328,181,343,310,254,56,376,175,125,382,303,207,358 (win at 236). Map: the surface and the islands along the top, sunken Atlantis and the gardens, the seaweed forest and the chasm, the abyss to the cathedral, the reef and the Kraken; the tunnels under the city as a planar plan in an inset (tools/ff19map).
## Temple of Terror (ff14) guide + map
400 sections. The source PDF holds two book pages per image: rendered at 400 dpi and split into halves (tools/ff14book/ocr.sh); PDF page 101 is a bad duplicate of page 102 and is skipped. Headers: band detection + single-number TSV lines + hand-checked positions in force.json; alignment kept running heads as a soft constraint. Every turn-to and stat line checked on 19 line sheets plus crops of every multi-foe table. Yaztromo's four spells via fn spells (34); spell costs deducted in the sections that say so; the golden rain (354) sets flag rain. Letters D E A T H as flags lD..lH (test death5 at 265). Abjul's shop (196, fn shop). Fights: Night Horror (onHit 1-3 no harm, onWound Skill drain, Skill 0 kills), Fiend breath (postRound), Fireflies (onWound spark), Tentacled Thing (onRound clock: fewer rounds than Skill), Sand Snapper tentacles (onRound snap: two in a row), Mutant Orc (fightAdj -2 without a knife/dagger), eagle v Pterodactyl as champion fights. Ruling para (103). Golden WAY=213,146,332,89,238,327,129,196,389,18,164,365,60,361,138,29,19,181,198,302,284,277,112,186,171,400 with PREFER and NOFLUCK. Map: overland north-to-south with the sea route on the west; the catacombs of Vatos as a planar plan in an inset (tools/ff14map).
## Talisman of Death (ff11) guide + map
402 sections (1-400 plus 42a, the tunnel crossing reached without lighting another torch). Torches counted (F.torch, starts at 5; test 'torch'). Skill drained by the Envoy of Death and Spirit foes (onWound drain; F.lifeDrain, undone where the book restores it). Roc (onHit, a 1 -> 55), Monk (onWound, 5-6 -> 366), generic onRound thresholds (fn th). Death and rebirth in the Valley of Death: sections 43 and 109 (fn reborn, reborn2) keep the initial scores. Alembic's shop list (WARES). Appeal to the Guild of Learning (fightActs, 189/201 -> 158). Rulings: ring (Skill +1 once, or +1 to Attack Strength), reborn. Source PDF image-only: OCR + header alignment in /tmp/ff11 (tools/ff11book); every turn-to and stat line checked on 21 line sheets. Golden WAY=100,296,44,8,20,33,395,192,110,269,385,69,51,12,400 STRONG=1 with EDGES for fn and hook targets. Map: Greyguilds-on-the-Moor drawn at a larger scale than the wilds (tools/ff11map); behind the waterfall as an inset plan; the Valley of Death off in the far north-east, reached only by dotted jumps.
## Scorpion Swamp (ff8) guide + map
Fighter only; Spell Gems are inventory items "<Name> Spell" given by the patron wizards (fn gems: Selator 6 Good/Neutral, Grimslade 6 Evil/Neutral, Poomchukker 5 Neutral; Halicar trades items for Neutral gems; one-off gems at 189, 381, 283, 396). Skill/Stamina/Luck Spells are use{} items (half Initial, rounded up, not in battle). No Provisions, no potion, no gold at the start. Clearings: CLEAR(n, before, ...) sets flag cN; "choose again" returns go to the clearing's choices (S[n+'a']) so they do not hit "been here before". "Leave by the path you came in on" tracked with flags (fromN at the bridge, qsW at the Quicksand, e320 Unicorn, e144 Spiders, e28 Slime). Kept foe Stamina for the Bear and the Pool Beast (fight kept: + fn keep). Statue fight tracks Stamina lost (track:'statueSt'). Rulings: magic sword bonus, Ranger's helmet, what the Thief takes. Source PDF image-only: OCR + header alignment in /tmp/ff8 (tools/ff8book); every turn-to and stat line checked on cropped line sheets (lines.py). Golden WAY=371,247,232,389,208,159,175 with EDGES for fn targets. Map built from the clearing graph (graph.js) in tools/ff8map.
## Flags tested but never set (found by scan during ff6 read-through) — fix in each book's read-through
- ff6 a41 (fixing now)
- ff3 r133: section 133 never sets r133 ("Try on the gold ring" stays offered)
- sor2 flanker: FALSE ALARM — sor1 section 187 sets it (campaign flags carry over)

## ff6 DONE (commit 7947f92, artifact 1797819954-2a72). Next: ff5 (City of Thieves), then ff1, ff3, sor1-4, T&T.
ff5 read-through: sheets s00-s87 read (sections 1-364); fixes in ff5.fix.txt are APPLIED in sources (not yet built)

## ff5 DONE (commit bab31f8, artifact 1797823141-f4fe). Fixes in /tmp/rt/ff5.fix.txt. Map spec edge 118->188 corrected to 118->166 (+160->182, 276->151).
Next: ff1 (Warlock) — also fix route221 crash; then ff3 (r133 flag), sor1-4 (Flanker never met), T&T guides. Then spelling sweep of app text in all books.
Artifact base_version now 1797823141-f4fe.
ff1 read-through: sheets /tmp/rt/ff1/s00-s81, asg built at /tmp/sor/ff1c/asg.json; started
ff1: sheets s00-s79 read (1-393); fixes in ff1.fix.txt applied to sources

## ff1 DONE (commit 3ef7042, artifact 1797824586-1462). Fixes in /tmp/rt/ff1.fix.txt. sorg ret-without-stack now asks for the noted reference.
Next: ff3 (Rebel Planet; r133 flag), then sor1-4 (Flanker), then T&T. Check sor1 sim loops at 114, 295, 448, 453.
Artifact base_version now 1797824586-1462.
ff3 (Forest of Doom): sheets s00-s86 read (1-383); fixes applied to sources (ff3.fix.txt)
## ff3 DONE (commit 3eda7f3, artifact 1797825912-9f2d). Next: sor1-4 (Flanker never met), then T&T. User uploaded ~62 new book zips (Dice Man, Interplanetary Spy, Blood Sword, etc.) — inventory pending.
User: HOLD new books until read-through done; more uploads coming.
sor1 read-through: asg /tmp/rt/s1pg (half-page index), sheets /tmp/rt/sor1/s* — sheets s00-s38 read (1-359), fixes applied to books/sor1.js directly (orig /tmp/sor1.orig.js)
Uploads incl. book maps (Way of the Tiger 1/3/5, Freeway Warrior 1-4 map jpgs in /mnt/user-data/uploads/*-image.jpg) — HOLD until read-through done.
## sor1 DONE (fixes in sor1.fix.txt). Next: sor2. User says all uploads done (HOLD them).
Artifact base_version now 1797826673-2343
sor2 read-through: sheets s00-s63 read (1-452); fixes applied to books/sor2.js (orig /tmp/sor2.orig.js)
TODO: same auto-chained-roll fix in sor3 (airR, arrows*, others), sor4 (hydraR repeat), sor1 (check night, smash, ransack1, bees, fall277, troll317, bites, gob407r callers)
## sor2 DONE (commit ebff8a8, artifact 1797827653-67dd). Next sor3 (also tap-roll fixes: arrows70/175/311, airR, demonR etc), sor4 (hydraR...).
sor3 read-through: sheets s00-s64 read (all 498): DONE; fixes to books/sor3.js directly (orig /tmp/sor3.orig.js). sor4 tap-roll fixes already applied (orig /tmp/sor4.orig.js)
sor4 TODO: 564 lose should exclude food (Healing Fruit) per 'not food or gold'; sim stuck once at 564 - investigate
sor4 read-through: asg /tmp/rt/s4pg, sheets /tmp/rt/sor4/s00-s119; read s00-s119 (all 800): DONE; fixes in sor4.fix.txt applied to books/sor4.js
## sor3 DONE (commit b8273bd, artifact 1797829253-d8a1). sor4 read s00-s26 (1-174) deployed partial; continue at /tmp/rt/sor4/s27.png. Artifact base_version now 1797829253-d8a1.
## sor4 DONE (commit e2a4905, artifact 1797830601-1adc). All 4 Sorcery! books read through. Next: T&T guides (bc, bcd, ded, dedd, nd, ndd, ww, wwd, gl, gld, so, sod, cot, cotd, ak, akd, aod, el, rm, vq). Artifact base_version now 1797830601-1adc. sims: sgrule now filtered.
## bc+bcd DONE (commit 5f58819, artifact 1797837494-882e). Tools: /tmp/rt/ttsheet.py (page sheets), tgtcheck.py + numcheck.py for text PDFs (secs.json). Next: ded/dedd. Base version 1797837494-882e
ENGINE TODO (tap-per-roll): multi-roll steps still roll together in one tap: srN, srN2, srTimes, srRace, srUntil, dodgeRun, aoVolley, aoSRs, aoPerSR, rmSnakes, elRats, el47, holes, climb5 (1759), in-fight preSR/brk/oneAt/web/silent/drown/hitSR/griffin/troll/giant SRs. Split each into one tap per roll after the T&T read-through.
## ded+dedd DONE (commit bd876ed, artifact 1797840861-8b35). Engine: rules.js chance() now DP (was slow, made sims look hung); paras timer (st.paras); money taro; climb lvl/attr; coins pick (coinRes); attrLabel; light with empty fail re-offers section; gambush one tap per ape. simo.js now skips grule/gtomap. Next: nd/ndd. Base version 1797840861-8b35.
## nd+ndd DONE (commit 87cc272, artifact 1797841869-afc4). Engine: WM weapon loot (m.wpn {n,d,req}); wmfight friendly:{r,test}; shoggoth SR tap; srAll one tap per roll; share 'you' ruling; pendWFlags (rulebook weapon); arrows poison stops when immune. Rulings added for nd (kcon, share) and ndd (misprints m*_*, kcon, share). Tools: /tmp/rt/pgsheet.py (page->sections sheets), /tmp/rt/ttsheetm.py (custom page map). Next: ww/wwd. Base version 1797841869-afc4.
- Cross-book question for user: trap hits outside combat ('take N hits' with no 'off CON') currently let armor absorb them; consider a global ruling.
## ww+wwd DONE (commit 82a8a72, artifact 1797843863-a574). Engine: teleportOut item use; holes per-thing taps + lostItems + regainLost; loseGear records lostItems; massacre two taps; srTimes/srUntil/srRace/grab one tap per roll; sellHalf/sellOne; giveItem/giveOne; test hasFinds; makeFoe rules.mrPerAdds; jabPick choice; lose k. Map edges refreshed via /tmp/dm/specedges.js (keeps places, replaces edges) then fixmoves+checkall; ww cheat sections put at start. Next: gl/gld. Base version 1797843863-a574.
## gl+gld DONE (commit fb0361b, artifact 1797844544-af1f). Engine: climbSeq and recover one tap per roll/day; restoreAll step. Next: so/sod. Base version 1797844544-af1f.
## so+sod DONE (commit 53af4e9, artifact 1797845598-f9a6). Engine: itemN; roll setMul; tests goldFlag/ed:N/dis:; guardGroups 2 taps; dodgeRun/srCount/srN one tap per roll; web, silent, drown are pre-round taps; throw once per round. wwd 45 sets 'taught'. Note: sod Deluxe text OCR (soa/sod_secs.json) misses some sections; Deluxe-only diffs checked. Next: cot/cotd. Base version 1797845598-f9a6.
## cot+cotd DONE (commit 86c31dc, artifact 1797847425-7e2e). Engine: srN2 per roll (added to needsRoll list line~236 — REMEMBER new tap steps must be in that list); preSR/foeSR/youSR/oneAt/dodgeTal pre-round taps; easyring; gauntReady timing; test all:. desc2.js handles cotd/akd (needs base loaded). Sheets: cot /tmp/rt/cot (pm offset 6/5), cotd /tmp/rt/cotd (offset 7), cotd OCR /tmp/cotdocr. Next: ak/akd. Base version 1797847425-7e2e.
## ak+akd DONE (commit ca252c2, artifact 1797848399-6312). Engine: akMode arena saving rolls pre-round taps (akSR, akPreList); croc ST tap; odds Y starts at 1 (original too). ak 19G leather/silk L3; 28A ->1A. akd rulings m15A, m25E. NOTE: simo.js does not load el/aod/rm/vq (use bot5 for those). Next: aod, el, rm, vq. Base version 1797848399-6312.
## Agent of Death (Deluxe) — read-through done, deployed 4eaa758, artifact 1797873548-cfbc
aod: engine aoVolley (with damage tap), aoSRs, aoPerSR one tap per roll; 73 gear optional, shield wearable
aod: 84 the three CON rolls only if wounded, one tap each
aod: 136 failing the cast no longer re-deals 86's damage; goes on to 203
aod: 279 run → ruling m279 (default 81, or printed 8)
aod: 286 losing CON to zero now starves you too
aod: 305 'came from 294' now only when you chose good fortune at 294 (not left over from an earlier visit)
aod: 311 cakes one tap per cake; ruling m311 for the misnumbered table
aod: 313 the Sewers of Oblivion disease is now the real one from its chart (with its attacks)
aod: aoLimit (316, 318) one tap per saving roll
aod: steel caps (73, 321) wearable armor
aod: Hela's House misprinted numbers → ruling 'hela' (default the paragraph the text means, or the printed number)
aod: 342 names the weapon class you rolled
## Elven Lords (Deluxe) — read-through done
el: PDF page link now opens each paragraph's own page (was always page 5)
el: fortune stones' -10 monster rating now also applies to the gargoyle (7), the Klorven chief (118) and the dragon's stomach (181, whose rating of 15 was not being set)
el: 36 the kris choice only shows if you carry a kris
el: 47 four Luck rolls, one tap each
el: torture (elTorture), rats, the 3-roll sequences, the trebuchet fireballs and 196's Luck rolls are now one tap per roll
engine: crossbow bolts (aoBolts) one tap per bolt
el: 77 stabbing a knife needs a knife or dagger
el: 30 now counts the spies you killed for you (50: 1, 90: 5 or 4 by ruling m90, 123: 2) instead of asking
el: 93A the creature: combat round, Luck roll and IQ roll are separate taps; fortune stones change its rating
el: 97 an Elf always goes to 62, as the book says
el: 111 toga adds its 3 hits on top of armor instead of replacing it
el: 152 the trap's damage was taken twice (here and again at 42); now only at 42
el: 184 remembers on your character sheet that you read the etiquette book, so a later trip costs the CHR
el: 196 the halved reward halves the 4-dice gold roll (was a 2-dice roll)
engine: rolled money now shows its dice
el: 232 asks whether you have Naked Doom, and pays the 3d6+3 gold if you don't
el: 240 an Elf always goes to 151
## Rainbow Maze (rm, rmd) — read-through done
rm/rmd: H the froglin's dagger and pouch are optional; if you leave them you can take them on a later visit
rm/rmd: N the troll always rolls 7 dice, even when its rating has grown on a later visit
rm/rmd: O the tulwar and shield are optional (treasure once); R snake rolls one tap each
rm/rmd: T the spear is optional; S the shard count shows its dice
rm/rmd: FF the medusa's sword and shield are optional; the only way on is to search her body, as the book says (the extra 'leave by the striped passage' is gone)
## Vvvarrr's Qiip — read-through done
vq: PDF link opens each paragraph's own page (was always page 15)
vq: 4 'back to the starting point' goes to 1 as printed (was 0)
vq: 13 the charms (how many, which, charges) and the Pouch of Gems (gem, value) are one tap per roll
vq: climbing (14), the yeti vote and the die-level saving rolls are one tap per roll
vq: 23 the pack misprint is a switchable ruling m23 (default <13>, or the printed <6>)
vq: 23 the concussion die waits for a tap

Artifact base now 1797875414-62f3. All four remaining T&T books done (AoD, EL, RM, VQ). Next: re-check Warlock (ff1) and Sorcery! 1-4 against newer standards (one tap per roll, optional loot, rulings, per-page PDF links).

## Warlock + Sorcery! 1-4 re-check done (1bfe79e, artifact 1797876880-6324)
sorcery: chain's catch two Luck tests now two taps; sor2 harpy coin toss waits for a tap
Read-through (task 59) complete for all guided books. Next per plan: scripted winning-path test per book (62), death recap (63), map marks (64), dice/battle card/desktop (65); then the ~250 new uploads.

## Task 62 winning-path tests: 24 full start-to-win recordings (21 T&T, ff1, sor1 + ...); endgame-only for sor2, sor3, sor4, ff3, ff5, ff6, ff7 (need waypoint routes: sor2 gate lines 48/209/207/274 + 101; sor4 Silver Whistle; ff3 hammer 312/58 + 232). Harness: /tmp/sim/simwin.js, simwinS.js (WAY, START, INV, FLAGS, STRONG, TAG); check: /tmp/rt/golden_check.sh; copies in repo tests/.
## Task 62 DONE (commit 39e69ae, artifact 1797886490-ba6d): full start-to-win recordings for all 28 guides (21 T&T, ff1/3/5/6/7, sor1-4), 37 of 37 replays pass. Harness flags added: WIZ, EAT, NOFLUCK, PREFER; trick menu limited to EDGES hints. Engine fix: Sorcery reference rules (anyOpts) now offered on "Turn to" cards too; "Never mind" returns to the step instead of re-entering the section. ff6 route types 281 at the missing-page section 170. Next: #63 death recap.
## #63 DONE + armor ruling (commit a2ebce4, artifact 1797890429-e271): death recap (g.snaps, last 6 arrivals; recap() in guided.js and sorg.js; grewind/sgrewind; skips doom sections and arrivals at CON/Stamina <= 0). Engine ruling trapArm (default a: face value, no warrior doubling) added automatically to T&T books with armor:true hits steps. Fixed so/sod 32D South (go option with step array). Next: #64 map marks/region names/label pass.
## #64 DONE (commit 72a30d4, artifact 1797891685-3de9): map marks (M.n[sec].k fight/find/near/dead; markK + nearMark wrapper on all actions in both engines; mapMarks() in landSvg). Region names: /tmp/mx/regions.js (also tests/maps) adds 'x' items with reg:1 to maps.js for gl, gld, cot, cotd, sor4, ff1, ff3, ff5 (ff7 had its own). Labels: fixlab.py+apply.js nudged ~90 labels; overlap.py all 0. Regenerating a map in /tmp/dm will drop these: rerun regions.js, fixlab.py, apply.js after. Next: #65.
## #65 DONE (commit c47b642, artifact 1797893575-ef19): landDice() in index.html (groll dice tumble/land, button shake 380ms); battleCard in guided.js (f.ht hit totals, foe MR bars) and sorg.js (f.as Attack Strengths, Stamina bars); covers: ensureCover/coverHtml (page 1 of own PDF via idb pdf:key or FS.files, wraparound -> right 47%, cached idb cover:key) shown on setup and at start; desktop CSS @min-width 1100 (wide main, sticky scrolling guide, compact header via html[data-play]); .gpdf bg var(--fld) for night theme. Test pdf.js locally: /tmp/pdfjs + playwright route (see /tmp/gt/cov.py, desk.py). All agreed items done; 250 new books still on hold.
## Citadel of Chaos (ff2) guide + map
Spells are inventory items "<Name> Spell" chosen at setup (bk.spellPick, sgsp/sgspx), count = MAGIC 2d6+6; cast fn crosses one off; Fire Wine stands in for Fire; Potion of Magic (2 doses) keeps a spell; Luck/Skill/Stamina Spells are use{} items (not in battle, half Initial, rounded down). Fruit of Silence (313) blocks spells the next time any are offered. Games room: Six Pick (ruling "six"), Knifey-Knifey, Runestones (one tap per game). Engine: fight youDice (3-dice Attack Strength), foeFixed (tentacle 15), spell-pick setup; "start unarmed" note only for w0:null books. Harness: simall4/simwinS pick spells (SPELLS env stored in golden). Golden WAY=235,180,238,91,291,37,217,355,400. 258 has no way in (placed in the middle room). Map: /tmp/hand/ff2_place.py (courtyard WALL, TOWER, insets g_/u_/t_), spec tests/tools/maps/ff2spec.js.
## ff2 DONE: commit a3c3d96, artifact 1797917799-0612. Next: ff9 Caverns of the Snow Witch, see /tmp/csw/NOTES.md
## Caverns of the Snow Witch (ff9) guide + map
Standard FF; one potion with one measure (potDoses:1); eat any time (eatAny:4); kit sword, leather armor, backpack (no lantern). Per-round rolls tapped: Banshee fear (preRoll fear185, failed roll loses the round via fightAdj), Ice Demon gas and White Dragon breath (postRound). Gnome's cupboard as a revisitable menu (cave74). Treasure at 171: 50 Gold per item left behind. Frostbite Skill tracked and restored by the warming potion (24). Golden: WAY in check data, PREFER '^Take 0 Gold|^Ground minotaur|^Garlic|^Four dragon', EAT, STRONG; EDGES for fn targets. Map /tmp/hand/ff9_place.py (mountains, road south, Crystal Caves plan).
## ff9 DONE: commit 68f62ec, artifact 1797922198-1b47. Next: LW1 (plan in /tmp/csw/NOTES.md)

## Flight from the Dark (Lone Wolf 1) — 2026-12-21
- New Lone Wolf rules engine (lwg.js): Random Number Table picks (tapped), Combat Results Table transcribed and checked,
  Kai Disciplines (Weaponskill weapon by random number), Action Chart limits (2 weapons, 8 Backpack items, 50 Gold),
  Meals/Hunting, Healing per section without combat, Mindblast/Mindshield, evading, Laumspur and Healing Potions.
- All 350 sections written from the clean text (no OCR). Cross-checked automatically against the book: every "turn to",
  every enemy's Combat Skill/Endurance, every Endurance change, Gold and items (tools: lw1map/defs, xcheck in /tmp/lw1).
- Section 20 offers the Backpack when you have lost yours; 28 vs 147 direction note (147's footnote) handled by onEnter.
- Tests: simlw.js (every section, random play), simwinL.js (recorded winning path, golden lw1.json); both in the gate.
- Map: the book's forest paths contradict one another (many sections reached from several far-apart spots: 157, 183, 264...).
  Planarity analysis (networkx) showed no flat drawing exists as-is. Resolved without crossings by: putting 157 on the
  highway itself; four long moves light roads already on the map (x86>cavalry via the wounded soldier and the battle,
  the officer's ride 183>97 via the battle, 81>183 via the highway at dusk, 278>149 via the highway); 261>264 runs past
  the farmhouse and across the field (fixroute.py); the walk along the stream 70>28 fords the path 42>157.
  Real jumps dotted: 162 dragged off, 48/73/50>243 falls, 145>165 carried to the citadel, 284>71 into the tomb, plus the
  insets (the tomb, Holmgard). checkall: 0 problems; labels: 0 overlaps. Files: tools/lw1map, tools/hand/lw1_place.py.

## Fire on the Water (Lone Wolf 2) — 2026-12-23
- Carrying Lone Wolf on from a win: Combat Skill, Endurance (at full), Disciplines, Weapons, Special Items; one more
  Discipline; the book's gold pouch added (50 at most) and shown as "carried + pouch"; Backpack and Meals reset.
  A new Lone Wolf can start any book. The Royal Armoury: take any two (hand in a weapon to take another).
- Engine additions: contest fights (arm-wrestling, 276), safe rounds, winIn/winLate, lossPick (a pick instead of a loss),
  foeMul (Sommerswerd doubles undead losses), weapon-like Special Items (Sommerswerd, Magic Spear), item sizes.
- Rulings: 290 (Hunting instead of the meal sent up), 194 (what the fishermen steal: Project Aon or Mongoose).
- Loops the book allows (the coach station and gaming-house, the Portholes game) are listed in the book (loops:) and
  not counted as traps by simlw.
- Map: Holmgard, two sea voyages as sea lanes (new road kind "sail"), the Wildlands coast road, the village by the cove,
  Durenor Forest and the Rymerift, the highway and Tarnalin (bore tunnels) to Hammerdal; Ragadorn (with the River Dorn,
  Sage Street, the Ragadorn Bridge and East Trade Lane, named as in the book) and Port Bax as plans. 0 problems, 0 overlaps.

## The Caverns of Kalte (Lone Wolf 3) — 2026-12-23
- All 350 sections; xcheck against the text: every flag explained (fn-driven targets, loseAt/winLate keys, meals).
- Discipline conditions checked automatically against every "If you have the Kai Discipline of ... turn to" (0 misses).
- New: Baknar oil, Kai ranks (Aspirant 6, Guardian 7), the vial room (each liquid once), Backpack places (Sleeping Furs 2,
  Rope 2, Tent 3), Alether +4, no potions before the Helghast's fights, the Javek's padded arm (lossPick), Fenor's
  extra damage, one-round ski charge (compare losses), the mission-failed ending (61, not a completion), "have you
  visited Ragadorn / the Graveyard" from the hero's own record (asked only when there is none).
- Rulings: 132 (eat a Meal: Mongoose), 152 (thrown gold lost when the trick fails), 4 (Bone Sword +1: Mongoose).
- Map: the surface of Kalte (both routes), the caverns (squared paper) and Ikaya as plans. Deaths reached from many
  places (66, 175, 139, 239) are "stay" sections: shown where you were (engine, checkall and fixmoves support).
  cross.py checks the plan for crossings (0). checkall 0 problems; labels 0 overlaps.

## Avenger! (The Way of the Tiger 1) — 2026-12-23
- New rules engine wotg.js (sys 'wot'): Endurance 20, Inner Force 5, Fate Modifier, Punch/Kick/Throw Modifiers, five
  Shuriken, the Ninja tools; Shurikenjitsu plus three chosen skills. Every roll waits for a tap: your attack (two dice
  plus the modifier against his Defence), the damage (Inner Force doubles it), his attack against your Defence, the
  damage, then a block (two dice under your Defence: no damage, and −2 on your next attack either way), Fate Rolls.
  Combat is told section by section as in the book: each foe's Endurance is kept across sections; a throw sets up a
  follow-up (+2 damage); fights against several foes (pick your target; their defence by how many are left; "block
  only one"); an ally who strikes too (Runeweaver against Olvar); the Captain's four-attack limit; Yaemon's blow-by-blow
  fight with Inner Force chosen before each move and spent whether or not it lands; the broken arm (no punches or
  Acrobatics after 301). A manual sheet and combat panel for the other five books.
- All 419 sections (there is no 356); built from the scans (no text layer): headers found in the images, two separate
  OCR passes compared for every "turn to" (xcheck2/xcheck4: all differences explained by OCR noise), every number lost
  at a line end read from the page image (2, 54, 117, 157, 178, 225, 230, 235, 346, 371, 385, 409), Defence, damage,
  Endurance and losses compared automatically (xdef, xdmg, xlose).
- Rulings: Inner Force on a kick's +2; when a Shuriken is crossed off; whether a foe's throw does damage (244); the Elder
  God's Endurance (22 or 26); the First Reverencer's Endurance (15 or 16); and the misprint at 244 (Dragon's Tail to
  326, the arena; meant 236).
- Map: the Endless Sea and the Island of Tranquil Dreams (new: ISLES), the west coast of the Manmarch, the river Fortune,
  the Mountains of Vision, the Sea of the Star (new: LAKES); Doomover, the arena of Mortavalon (its four sectors, fences
  and moat) and Quench-heart Keep (moat, walls, the Keep with its ground floor and roof, the vaults) as plans (new:
  INSET_SHAPES). The only crossing is the book's own: the wilderness route crosses the track north from Mortavalon
  (341). cross.py 0; checkall 0 problems; labels 0 overlaps. Files: tools/wot1map, tools/wot1book, tools/hand/wot1_place.py.

## The War-Torn Kingdom (Fabled Lands 1)
- New engine flg.js (sys 'fl', actions f*): six abilities and Rank, Stamina, Shards, codewords, titles, blessings,
  resurrection deals, houses, the Merchants' Guild bank and investments, ships with crews and cargo, diseases and
  poisons, ticks, shops with weapon types and item bonuses; every roll and every "turn to" waits for a tap; the 6
  pre-made heroes or a profession, with a random name.
- All 680 sections from the text layer, each checked against the page images: turn-to targets (xcheck), numbers
  (xnum), Difficulties and foe stats (xpair), codewords (xcw) and the rest (xmisc); every difference explained.
- Rulings: when a blessing can reroll, and the readings at 166, 310, 473, 574 and 593, and two more (see the book file).
- Tests: simfl (plain and with every ruling, 80 walks each, long walks of 30): no errors, no stuck states, every section
  seen; golden path to 384; browser walks at desktop and phone widths.
- Map: Sokara, its roads, rivers, hills, peaks and coast, with Yellowport, Marlock City and Caran Baru as street-and-wall
  plans (new: 'peaks', 'spire', INSET_SHAPES 'blocks', CITY_ICONS); cross.py 0; checkall 0 problems; labels 0 overlaps.
  Files: tools/fl1map, tools/fl1book, tools/hand/fl1_place.py.

## The Castle of Darkness (GrailQuest 1) — 2026-12-24
- New engine gqg.js (sys 'gq', actions q*): LIFE POINTS (two dice times four, best of three), Excalibur Junior, the
  dragonskin jacket, Lightning Bolts and Fireballs, potions and salve, Friendly Reactions and Bribery, EXPERIENCE and
  PERMANENT LIFE POINTS, the Luckstone, Sleep and the Dreamtime, spells, the magic duck. Death sends Pip back to the forest;
  foes killed stay dead as ghosts.
- All 156 sections from the text layer; every number and turn-to compared with a second OCR pass (xocr), plus xcheck/xnum/xrev.
- Rulings (9): what hits (card vs Merlin), knock-outs at 5, Friendly Reaction throws, EXPERIENCE for friendly/bribed foes,
  the bolt at 7, 47's target, the missing 4 at 53, 77's retreat, and what the magic duck does.
- Tests: simgq (plain and with rulings and long walks), golden path to 135, browser walks at desktop and phone widths.
- Map: Avalon and the forest; plans of the courtyards (walls, dividing wall with the double doors, battlements walk),
  the caves and the underground lake with its island, Ansalom's lair, and the Dreamtime as separate chambers.
  cross 0, checkall 0, labels 0. Files: tools/gq1map, tools/gq1book, hand/gq1_place.py (new shape: 'isle'; FORT_INNER).

## Crypt of the Vampire (Golden Dragon 1) — 2026-12-24
- New engine gdg.js (sys 'gd', actions k*): VIGOR/AGILITY/PSI with normal scores, fights by each section's own table, two
  foes at once, the Hellhound's changing table, FLEE (standard, free, the Hobgoblin's one die, the crucifix, the curse),
  broken and ancient swords, four ready-made heroes or your own with a random name.
- All 290 sections; turn-to targets (xcheck), choice order (xorder), numbers both ways (xnum and reverse) and a second OCR
  pass (xocr): all explained. Rulings (4): the oil-lamp as a lantern, the candlestick and sword penalties, 63's PSI, 85's scores.
- Tests: simgd (plain, rulings, long walks), golden path to 290, browser walks at desktop and phone widths.
- Map: Wistren Wood and the grounds; plans of Tenebron Hall and the crypt (squared paper). cross 0, checkall 0, labels 0.
  Files: tools/gd1map, tools/gd1book, hand/gd1_place.py.

## Bloodfeud of Altheus (Cretan Chronicles 1) — 2026-12-24
- New engine crg.js (sys 'cr', actions x*): Might and Protection with weapons and armor (helmet, breastplate, shield,
  Hephaestus' divine arms), Honor and Shame (Zeus strikes when Shame passes Honor), the gods' Favor and Disfavor and your
  patron's aid, one prayer to Zeus per adventure (and the extra ones the book grants), wounds, retreat and surrender,
  javelins, the twig-spear and the ruby amulet, hints at the italic paragraphs (+20), and the chariot races at Acharnae.
- All 620 paragraphs re-read by cropping each one from the page images; every turn-to target checked on the page.
  The 74 italic paragraphs found from the unreferenced hint paragraphs and checked by eye. 311 and 421 cannot be reached.
- Rulings (2): keeping Hecate's effigy at 260, and the food offering at 418 without carrying food.
- Tests: simcr (plain, and with rulings and long walks): no errors, no stuck states, every paragraph seen; golden path to
  336 (196 taps); browser walks at desktop and phone widths.
- Map: Greece from Delphi and Thebes to Troezen, the Gulf of Corinth, the Saronic Gulf and the islands of the voyage
  (Ceos, Cythnos, Melos, Delos, Thera, Cythera) to the coast of Crete; plans of the city of Athens (walls and streets),
  the palace of Aegeus with the plain outside the walls, and Hecate's chamber. cross 0, checkall 0, labels 0.
  Files: tools/cr1map, tools/cr1book, hand/cr1_place.py, browser/walkcr1.py.

## Fixes after Bloodfeud of Altheus — 2026-12-24
- Italics: every paragraph number of Bloodfeud of Altheus checked on the page images; exactly the 74 listed are italic.
- Athens plan redrawn so every turn reads as the book says it: left to the stoning and on into the city, right to the
  bard; past the bard, left to the poor dwellings, right to the grand houses; at the crossroads, right deeper in, the
  narrow street straight on. The palace plan laid out so the ways out to Marathon and the Piraeus reach the edge.
- Plan exits on every map with plans (13): walks into and out of a plan are solid lines with an arrow and "to ..."
  (one "out of ..." arrow for three or more ways onto the map); only real jumps stay dotted. Each of 154 moves judged
  from the book's words: 114 walks (tools/hand/exits.py). The map key in the app explains arrows and dotted lines.
  Label checks (fixlab/overlap) now also catch two labels with the same words overlapping.
- Winning paths for every patron god (Aphrodite, Ares, Poseidon, Athena, Hera, as well as Apollo), each replayed in
  the browser tap by tap with the same dice (browser/goldcr1.py) at desktop and phone widths: all reach 336.

## At the Court of King Minos (Cretan Chronicles 2), 2026-12-24
- Hero carry-over for the Cretan Chronicles: win Bloodfeud and the next book offers "Carry on as this Altheus" (Honor, Shame, arms, armor, possessions, gods, patron; Zeus once more; unused extra calls and Intelligence carry too). A new Altheus gets the book's own Chronicle Sheet for the patron chosen at 38.
- All 540 paragraphs written from the page images (OCR read three ways, every "turn to" checked against a cut of the page; 225's west is 122, not 422). The 50 italic paragraphs match the 50 unreferenced hint paragraphs exactly.
- Book rules: Endurance and Intelligence; the pankration (355) as its own tap-by-tap game; the bluff (445); Crabia's night lessons (subtract 20 at 100 and 171); torch countdown of 40 paragraphs, lamp, or darkness (-2/-2 in labyrinth fights); Hera's sword 8/8 against the divine Minotaur; arms hidden or taken in prison and brought back by Demeter (200). Five rulings.
- Map: Crete's north coast; the palace of Knossos with a corridor ring round the central court; the painted halls of the labyrinth laid out by the book's compass ways (least squares, then a crossing-free search); the labyrinth after the earthquake from a planar embedding. Every move drawn; walks between plans are arrows; the Minotaur fight and its aftermath are "stay" paragraphs shown where you were.
- Goldens for every patron that the dice allow, plus a carried hero from the cr1 golden; browser replays of both.

## Return of the Wanderer (Cretan Chronicles 3) — cr3
- Book: tools/cr3book (head.js, d1–d12.js, tail.js; build.sh joins them into books/cr3.js). All 600 paragraph headers and every "turn to" checked by eye on page cuts; fixes from the images: 340→15, 444→190, 487→530, 551 is a choice so the hint can be taken before the death.
- Engine (crg.js) gained: noArmor/noWeapon fights, the Zeus ring (refuses on a 6), surrender without the strip, keepMe lists, wound floor, one-die rounds, foe-only rounds, several foe strikes a round, flags at Seriously Wounded, the white flower's petals, the Fire-ants (each hit stops one of many), dieNoZeus, view-backed steps that wait for a tap; no hint once you are Dead.
- Mini-games as views: the boat race (435), the cart fight (454), the Golden Fleece (106) and the golden game (401), with rulings rDouble, rStake, rOther, rScourge.
- Winning paths: poseidon, athena, ares, apollo, and carry (the hero of cr2's athena path carried on). Hera and Aphrodite: the path search has not found a win yet (no sign of a book error; their routes run short of Honor at the paid aids).
- Map: tools/cr3map (run.sh). Places from real longitudes and latitudes (geo.py), hand-laid sea lanes (via.json), the Magnesia peninsula and the Hellespont and Bosporus added to the coast. Voyages that land at the Piraeus are drawn to the harbor and the walk up to Athens; the oasis voyage is drawn by Memphis and down the Nile (478). Two sea lanes cross where the voyages must: the Oresander voyage into the Pagasetic gulf crosses the Pelion–storm voyage, and Markos' ship from Africa to the Piraeus crosses the raft from Egypt to Taenarum (both join mainland to mainland, so no route avoids it).

## Battleblade Warrior (Fighting Fantasy 31) — ff31
- Book: tools/ff31book (head.js, s1.js, pg.js, tail.js; build.sh joins them into books/ff31.js). All 400 sections written from full-section cuts of the page images; headers aligned with force.json.
- Book rules as hooks only: Provisions eaten where offered (+4, carry at most 4); the healing balm as a call to 42 from any choice (two uses); silvered arrows counted; gems thrown for Laskar and only a thrown one taken back at 46; the Lizard Men who escaped (240) counted for the copse battle (36); preRoll dice for sling-stones, the javelin and stray arrows; the Wasp Spider's poison as a rolled wound; mind combat with the Guardian Spirit; the 20-round dash to Capra and the Venus Fly-Trap as tap-by-tap rolls. Ten rulings, shown as start notes.
- Golden: the Arm of Telak (106) and the emerald Eyes from the Warrior-king's crown (197), through 46 and 228 to 400. simall4: no stuck states, loops or errors.
- Map: tools/ff31map (run.sh). Vymorna walled on the north bank, the trenches and camp to the east, the river up to the rapids, Capra and the downs to the north, the caravan and the jungle to the Lion Heights; the ruins beneath Kharnek as a plan, with the two Warrior-king doors as one room and the four ways into the room of stone slabs as one place. Every move drawn, no crossings, no label overlaps.

## Slaves of the Abyss (Fighting Fantasy 32) — ff32
- Book: tools/ff32book (head.js, s1.js, pg.js, tail.js). All 400 sections written from full-section cuts of the page images; nine headers placed by hand in force.json; two full-page plates (237, 238) skipped.
- Book rules as hooks only: the 21-box Time Sheet (box 19 sends you to the Hornet Assassin at 57 and back; box 21 is 326); killing blows on a double 6 with your sword, and the no-sword penalty; Barolo's buckler; the forest numbers written for you; the three potions drinkable at any choice; the windows of the keep; bribes typed in; the herb cypher (31); the Quagrant, Ant Symbiote and burning-jailer fights. Ten rulings, shown as start notes.
- Golden: the long road through the palace, the pit and the locket, Sige's fall (384), Aletheia's herbs, the Jheera torch, the Slave Master, the Abyss and the broth (280) to 400. simall4: no stuck states, loops or errors.
- Map: tools/ff32map (run.sh). Kallamehr walled, the road north to the borders, the road east to the valley of the horde with Kamadan, Hasrah and the stockade, the shifting forest in the mountains; the caverns beneath the mountain and the Abyss as plans. Every move drawn, no crossings, no label overlaps.

## Stealer of Souls (Fighting Fantasy 34) — ff34
- Book: tools/ff34book. All 400 sections written from full-section cuts of the page images; five headers placed by hand; full-page plates skipped.
- Book rules as hooks only: Alsander's seven spells (three learned at 188, each once; Dispel Illusion twice with the Platinum Amulet), fear as a Skill penalty carried into the next fight, the letter-count spell test (372), the Fire Globe duel with Mordraneth, the Magical Sword (+1 Skill, heals after a hard fight), chain-mail, potions, Luck Powder and incense, the gambling and Alkandi's shop. Ten rulings, shown as start notes.
- Golden: the Stormbird, the Sea Giant's scroll, the lizard's medallion, the Crypt gates, Mehrabian and Alsander, the Empire of Illusions and Mordraneth (400), played with a strong hero. simall4: no stuck states, loops or errors.
- FF33 Sky Lord is skipped: it is science fiction with spaceship combat, which the engine does not have.
- Map: tools/ff34map (run.sh). The Isle of Despair from the trail directions; the Iron Crypts and the Empire of Illusions as plans laid out crossing-free (anneal.py for the Crypts; the Empire by hand from its planar embedding). Every move drawn, no crossings, no label overlaps.

## Daggers of Darkness (Fighting Fantasy 35) — ff35
- Book: tools/ff35book. All 400 sections written from full-section cuts of the page images; seven headers placed by hand in force.json; full-page plates skipped (skip.txt).
- Book rules as hooks only: the poison figure (22 areas; doubled after an Unlucky Test at 44, 131 or 174; the fountain at 238 skips a mark; none after 363), the lucky piece in your boot, Medallion escapes from lost fights, the magic die through the Maze of Korkut (160), the snakes-and-blocks grid (77), the Necromancer staircase (266), the alchemy table and the six Powers (Fortune makes Luck tests succeed), Darkfight, Treffilli sprigs, the matching-dice traps, the joust, bribes, the dice games and the trading-post. Thirteen rulings, shown as start notes.
- Golden: found by simwinS with a strong hero, through the Mazes and the Fortress to the Throne (400). simall4: no stuck states, loops or errors.
- Map: tools/ff35map (run.sh; the layout comes from c/ann.c, a crossing-minimizing annealer seeded from the planar embedding). Kazan with the snows below Drago's Gate, the Yigenik lands, Brassino-Dendro, the plain and the Bogomil settlement, Torrez and the Uruz, walled Sharrabbas with the Ilkhan mountains south of it as the book says, and Korkut on its bay; the Fortress and the Mazes of the Bogomil, Uruz and Korkut (from the book's own chart) as plans. Every move drawn. Where two tracks are forced to meet the map shows a junction; the one crossing left is in the Maze of Uruz, where the tunnel at 66 drops beneath the others (141). No label overlaps.

## Armies of Death (Fighting Fantasy 36) — ff36
- Book: tools/ff36book. All 400 sections written from full-section cuts of the page images; ten headers placed by hand in force.json; plates skipped (skip.txt).
- Book rules as hooks only: the army kept as troop counts (Warriors, Dwarfs, Elves, Knights, White Knights, Northmen, Marauders, Hill Men, Rat Men) in the hero's notes, the skirmish table for battles (losses taken in blocks of five, you choose who falls), numbered items whose number you turn to, the gift box, the pie-eating contest, the dice game in Karn, the shops and Max's haggling. Rulings for every point the book leaves open, shown as start notes.
- Golden: found by simwinD (simwinS with a trace) with a strong hero, through Zengis, the Starstone Caves and the Forest of Fiends to the final battle (400). way.txt holds the settings. simall4: no stuck states, loops or errors.
- Map: tools/ff36map (run.sh). The River Kok from Fang, with the Flying Toucan on the river and the land road on its north bank past the marsh and the cages wood, the fork where the north branch leads up to Claw, Karn and the Starstone Caves across the Pagan Plain, the Forest of Fiends, the chasm with its three bridges, and the plain where the Army of Death waits; Zengis and the Starstone Caves as plans. Every move drawn, no crossings, no label overlaps.
- Renderer fix (hand/handrender3.py): the ground texture now takes the first region that is not plain grass, so maps that list a whole-land grass region first (ff31, ff32, ff35) now show their woods, hills, marsh and mountains; those three maps were drawn again.

## Vault of the Vampire (Fighting Fantasy 38) — ff38
- Book: tools/ff38book. All 400 sections written from full-section cuts of the page images and checked target by target; header 143 and 393 placed by hand (force.json); plates skipped (skip.txt).
- Book rules as hooks only: Faith (one die plus 3, rolled at creation; the book's "roll one die and add N" tests), Afflictions (Lycanthropy and Major Lycanthropy, the Curses of the Healer, the Bat and the Raven, Slow-acting Poison) with their effects, Jandor's ring of three random spells (Greatstrike and Jandor's Bolt as fight buttons, Trueheal and Luckspell between fights, Forcewall and Shatter where offered), coffins destroyed, the Count's Stamina carried through 372, 28, 63, 178 and 212, Holy Water, the Silver Mirror's free strike, Nightstar and the silvered chainmail, the Ring of Regeneration, the Sage's paid answers, the coded plaque (350), and fights that leave and come back (the Vampire Mist, the bat and weasel, the River Snake, the Necrotic Jelly). Ten rulings, shown as start notes.
- Golden: found by simwinD with a strong hero (way.txt). simall4: no stuck states, loops or errors.
- Map: tools/ff38map (run.sh). Leverhelven, the forest trail, the Gnome's ferry and the river, the forester's cottage and the night road to Castle Heydrich; the ground floor, the upper floor and the Crypt as plans (moves across the courtyard and along the main corridors are drawn through them). Every move drawn, no crossings, no label overlaps.
- Skipped: FF37 Portal of Evil — the only scan is missing pages (sections 124–125 and 277–280).

## Fangs of Fury (Fighting Fantasy 39) — ff39
- Book: tools/ff39book. All 400 sections (and the split sections 69b, 322b, 342b, 395b) written and checked against full-section cuts of the page images (fs/), target by target.
- Book rules as hooks only: the Wall counter, Black and White Cubes (the White Cube question asked at each pictured section), gems and their values, the ransom, the block caves of the Homrath and their numbers, the number puzzles (79, 232, 330, the lock at 381), the Elven game, matching dice, the climb at 368, half valuables rounded down, and Jaxartes. Twelve rulings, shown as start notes.
- Golden: found by simwinD with a strong hero (way.txt). simall4: no stuck states, loops or errors.
- Map: tools/ff39map (run.sh). The overland from the Northern Mountains and the Fangs down past the Potamos to Zamarra and Karakum, with the monastery, Jaxartes' tower, the Dragonlands caves, the Homrath caves and the inside of the Fangs as plans. Places merged where the book walks the same ground (Salik's Way; the forest fork with its bottle and riverpath sections; the mound), and moves that carry or drop you read as jumps (jumps.txt). Every move drawn, no crossings, no label overlaps.

## Master of Chaos (Fighting Fantasy 41) — ff41
- Book: tools/ff41book. All 400 sections written and checked against full-section cuts of the page images (fs/), target by target; five headers placed by hand (force.json).
- Book rules as hooks only: the three Skills chosen before section 1, starting with nothing (bare fists wound for 1, the Lucky and Unlucky punch, Skill −2 without armor and shield, the arena's lent kit), NOTORIETY and leaving Ashkyos at 8, meals you must eat, carrying limits (backpack and camel), the shops of Ashkyos (Ali's weapons, Hotsalt, Suki with her discount and Notoriety, Bokhannon's riverboat and camel, the food shops), the thirty seconds at 3 and 267, the fights where only the highest Attack Strength strikes (109, 225, 293, 11), the Necromancer's spell and spectral claw, the crossbow duel on the stairs, potions, the Luck Ring and the Moon Sword's charges, Jesper and the Silver Whistle, and the numbers the book has you work out (330 from the book's title, 56 from the Mutant Scorpion, 29 from the amulet's rays, 240 from the saffron). Nine rulings, shown as start notes.
- Golden: found by simwinD with a strong hero (way.txt). simall4: no stuck states or errors (the nomad camp may be revisited, as the book allows).
- Map: tools/ff41map (run.sh). The book's own regional map: Ashkyos on its bay, the River Bloodsilt and the River Ashen to Rahasta, the scrubland and Dead Lands west of the river, and the ruins of Kabesh in the south. Ashkyos (its district map is not in this scan, so its districts follow the text), Rahasta, the ruins of Kabesh (by the book's compass list) and the Chaos Pits are plans. Death in your sleep (152) is shown where you were. Every move drawn, no crossings, no label overlaps.
- Skipped: FF40 Dead of Night — no scan in the uploads.

## Seas of Blood (Fighting Fantasy 16) — ff16
- Book: tools/ff16book. All 400 sections written and checked against full-section cuts of the page images (fs/), target by target; six headers placed by hand (force.json). Numbers the scan's text layer garbles (an 8 printed as S, 110 as "no") were read from the second scan of the book.
- Book rules as hooks only: CREW STRIKE and CREW STRENGTH (rolled as you set sail; Strength capped at its Initial score), the LOG of days (fifty to Nippur, a Stamina point back each day), rolls of three dice against CREW STRENGTH with the ghost's blessing, the sacks of the winds, and the Sea Sprites' blessing or curse, crew battles round by round with the escapes the book allows, slaves taken and sold at each market's price, recruiting by the point and by the die, the bets in Calah (Bataar races, punch-out where the first blow wins, el-Fazouk's dice), the Awkmute's blows and staff, the Giant Leech, the abbot's sword, the Cyclops wrestled bare-handed to 311, LOG odd or even, and the count of gold at the summit (36). Seven rulings, shown as start notes.
- Golden: found by simwinD with a strong hero along the richest course the book allows (way: Enraki, the Shade's merchantman, the merchant at the shoals, Kish, the Troglodytes' chest, the slave-market, the pirates' treasure, then Nippur). simall4: no stuck states, loops or errors.
- Map: tools/ff16map (run.sh). The book's own map of the Inland and Southern Seas: Tak, Lagash and the Parine River, Calah, Assur, Kirkuk and Mount Martu-Amurru down the western shore, Enraki, the Shoals and Trysta, the Kish Isthmus, the Roc and the Isle of Volcanoes, the Channel of Goth and Shurrupak, the ice mountain, Kazallu, the Three Sisters and Nippur. Sea lanes are the Banshee's courses between the waters the book names. The fortress of Enraki, the shrine up the river from Assur, the crypt beneath the stony hills, the wreck and the Krell's cave, the Roc, Calah, Shurrupak, the Kish Isthmus, Kazallu and Nippur are plans. Every move drawn, no crossings, no label overlaps.

## The Keep of the Lich-Lord (Fighting Fantasy 43) — ff43
- Book: tools/ff43book. All 400 sections written and checked against full-section cuts of the page images (fs/), target by target, and every target in the text layer compared with the guide; mismatches settled on the page images.
- Book rules as hooks only: RESOLVE (one die plus 5) and its tests, with the Potions of Resolve that pass the next two tests; the Alarm Value and its rolls at 239 and 377, the Shadow Cloak, the Ring of Communing's three charges, the Charm of Disruption noted and returned from (253), the Elixir of Lhyss drunk at any time (35), the Ivory Spear's double damage against the Undead, the Polished Shield, the Thrasher's tail and the Rock Golem's lightning breaking into their fights, Lady Lotmora's bite and the night that makes her coven stronger, Kandogor stepping back at 3 Stamina, the Skull Beast's shell (the iron mace and the surprise attack), the Temple Guardian's luck, the archers who hit friend or foe, two pirates at a time with your back to the wall, Baracas's wrestling, the bets on Baracas and Grom, and Mortis at the dam. Eleven rulings, shown as start notes.
- Golden: found by simwinD with a strong hero (WAY=400). simall4: no stuck states, loops or errors.
- Map: tools/ff43map (run.sh). Stayng Island from the book's own words (no map in this scan): Siltport on the west coast, the road north to Menela with the crags on its right and the tomb of Mortis up a ravine, the pass between two peaks and the old quarry, the three-way crossroads at the Dead Men Inn, the gibbet where the road forks to Benari and Port Borgos, the old battle-site, the River Scort up to Bloodrise Keep and the dam of bones, Shamdabag Wood with its clearing and Whistlestone Tor to the west, and Keladon on the south coast. Bloodrise Keep, Keladon with its cove and the Merciless, the inn and the cemetery, the Temple of Lhyss, Benari and its tunnels, Port Borgos and the black sands beyond the tor are plans. Every move drawn, no crossings, no label overlaps.
- Skipped: FF42 Black Vein Prophecy — needs an engine feature (Skill, Stamina and Luck are rolled mid-adventure at 170, 223 and 357, not at setup).

## Legend of the Shadow Warriors (Fighting Fantasy 44) — ff44
- Book: tools/ff44book. All 400 sections written and checked against full-section cuts of the page images (fs/), target by target, and every target in the text layer compared with the guide; mismatches settled on the page images (the scan's text layer misread about a dozen targets and several prices and foes' scores).
- Book rules as hooks only: chainmail, plate and leather armor with their own Lucky and Unlucky numbers and Skill-test penalties, the battle-axe and the mace, the Ring of Agility, the Amulet of Luck, the Ring of Destiny, the Spear of Doom and its Life-force (and Voivod, who feeds on your wounds), the Murder Sphere, the Shadow Warriors (rolled, banished, the Ring of Rabbam, each one's own attack) and their return paragraphs, Bartolph's loaded die and the bets, the Mandrakes thrown on the fire, the guards to be disarmed, the Kalundai's arms, the Crombane's acid, the Behemoth's skull, the six Haggwort, the bricks, the Undead, the rapids, the rope-bridge, the arrows, the gold thrown in Masonic Square, the East Gate and its Fire-crackers, Karnstein's three ways and the hunt for Voivod by the number of a place's name. Ten rulings, shown as start notes.
- Map: tools/ff44map. The overland map from the book's own map and words (Royal Lendle, Magyaar Pass, the Weirtown road, the Wizard's Well and the hermit, Hustings Moor, Gornt, Narbury, Cauldon Ring, Shattuck, the Witchtooth Line, Karnstein and the Battle Plains), with plans of Royal Lendle, Gornt, Hustings, Shattuck and the circus, Cumbleside, the Forbidden Caves and the Dark Elves' temple under the Line. Cauldon Ring is reached and left only by the Horned God's magic (dotted). 0 problems, 0 overlaps, 0 crossings.
- Golden: found by simwinD from 60 with the gear bought in Royal Lendle and found on the way. simall4: no errors or loops; the only stuck states are the Shadow Warriors' return paragraphs (223, 335) when a run starts at them cold, which no reader can do.

## Spectral Stalkers (Fighting Fantasy 45) — ff45
- Book: tools/ff45book. All 400 sections written and checked against full-section cuts of the page images (fs/), target by target, and every target in the text layer compared with the guide; mismatches settled on the page images (thirteen wrong targets in the text layer, listed in NOTES.md), and sections 305 and 324, which the text layer runs together with others, written from their pages.
- Book rules as hooks only: the Trail score and Trail tests (the Talisman takes 2 off), the Silica Serpents' acid and Luck in the fight, the Sandsnake's coils and fangs, the Feliti pack's roll for which one attacks, the Mantir duel, the Goblins in the dark, the Grappler (Skill for Stamina), the two Golems' dodges, the Siccator, the beams, the Lithogen, the Karanth, the Energy Leeches and the sea water, the Heatsword and the enchanted sword, the Ophidian armor, the patchwork monster's trinkets, the Robot's trades, the Mantir's price, the Clay ball that saves you from the Stalkers, Cerod the Harp, the Hunting-Horn tried twice, and Semeion's reading of the seven round signs. Nine rulings, shown as start notes.
- Map: tools/ff45map. The Ziggurat World from the book's words (the lowest tier of woods, meadows, shore and the Colepods' plains, the sea to the west; the great cliff and its zig-zag path; the second tier of crags, ravines, towers and the Ophidians' escarpments; the curtain of cliffs; the Crystal Garden and the Vitreous Citadel), with plans of the Grand Tower and its tunnel, the Citadel, Semeion's maze after the book's diagram, and every other world the Aleph reaches. Aleph journeys and being carried off are the only dotted jumps. 0 problems, 0 overlaps, 0 crossings.
- Golden: found by simwinD from section 1, 43 steps to 400. simall4: no errors, no stuck states, no loops.

## Tower of Destruction (Fighting Fantasy 46) — ff46
- Book: tools/ff46book. All 400 sections written and checked against full-section cuts of the page images (fs/), then every section where a guide target is missing from the text layer was cut again and re-read on its image (fullL.py); the fixes are listed in NOTES.md. 337's printed "turn to 263" is kept and noted in the rulings.
- Book rules as hooks only: Honor and the Honor table at 100 and 197, days elapsed (until the Ice Palace) for 135, 365 and the Fire Demon, meals you must eat, crossbow and magic bolts, the four spells Lefarel teaches, the Shield of Warding, Tassaskil's two enchantments, the Stone Jaguar and the Wand of Cold as fight actions, the Ice Ghosts and the heavy mace, the four Nightgaunts two at a time, the Great Golem and the magic bolts, the Cloak Haunt, the Fire Breath and Speed potions, the Ice Mite, Zeverin and Relem. Eleven rulings plus one on 337, shown as start notes. The book's eat-any-time rule is on (eatAny), and the same rule was found missing from Keep of the Lich Lord (FF43) and added there.
- Map: tools/ff46map. The overland journey from the book's words, with plans of the Sphere, the Tower of Destruction, the Ice Palace (rectangle, gatehouse mid-south, corner towers placed from 23 and 265, the Great Tower mid-north, the Cathedral in the middle), the Ice Crypts, every tower, the workshops and Aliades' study. Light beams, magic transport, the dragon ride and the harness glide are the only dotted jumps. 0 problems, 0 overlaps, 0 crossings.
- Golden: found by simwinD from 306 (arrival at the Ice Palace, carrying Tasrin's Ring as the first part gives it), 220 steps to 400. Simulated heroes from section 1 do reach the Palace, but none of 40,000 random strong heroes then won (the trek leaves them short of food and Stamina), so the scripted run starts at 306. simall4: no errors, no stuck states, no loops.

## Siege of Sardath (Fighting Fantasy 49) — ff49
- Book: tools/ff49book. All 400 sections written and checked against full-section cuts of the page images; fixes are listed in NOTES.md.
- Book rules as hooks only: days of the week, herbs, the bow and arrows, Istu at your side, Love Potions, the shop, the number puzzles (rings, Brain Slayer, Mystery Potion X, the components), the Morn, the ghost, the Slykk, beetles, mould, mist and Loki's questions. Thirteen rulings shown as start notes.
- Map: tools/ff49map. The overland journey from the book's words with plans of the Council Hall, the Dwarf mine, the tomb, Corianthus's castle and the Dark Elves' city. 0 problems, 0 overlaps, 0 crossings.
- Golden: found by simwinD from section 1, 185 steps to 400. simall4: no errors, no stuck states; one rare loop at 381 (the Morn) is the book's own.
- Skipped: The Crimson Tide (FF47) needs engine features (age, Ferocity, Permanent/Temporary Stamina).

## Return to Firetop Mountain (Fighting Fantasy 50) — ff50
- Book: tools/ff50book. All 400 sections written and checked against full-section cuts of the page images; notes in NOTES.md. A ruling covers the misprint at 79 (352 against 209).
- Book rules as hooks only: no Provisions; golden dragons’ teeth and their numbers; number puzzles; “Z” coins; Deep Sea’s shop; the boat’s crew and the Razorfish; the Harpy; the Doppelganger; the undead Chaos Warrior; the Hunchback; the Gorgon; the Slime Beast; the Death Head; the eyeball contest; the Mummies; losing your sword; Demon’s breath. Ten rulings shown as start notes, plus the 79 switch.
- Map: tools/ff50map. Overland, a plan of Kaad and a plan of the tunnels inside the mountain. 0 problems, 0 overlaps, 0 crossings.
- Golden: found by simwinD from section 1, 248 steps to 400. simall4: no errors, no stuck states, no loops.

## Island of the Undead (Fighting Fantasy 51) — ff51
- Book: tools/ff51book. All 400 sections written and checked against full-section cuts of the page images; notes in NOTES.md. A ruling covers the misprint at 79 (46 against 146).
- Book rules as hooks only: Presence, knife and shield penalties, meals you must eat, Lung Rot, numbered gems and names, highest-Attack-Strength fights, the Black Skeleton, Parraine, the Brass Orb, Stoneskin, the Blue Potion, venom, bane, Ethereal Oil, acid, slime, the hermit and the apprentice, diving and the five actions. Eleven rulings shown as start notes, plus the 79 switch.
- Map: tools/ff51map. The island with plans of the lighthouse, the ship, the monastery, the barrows, the tower, the chute and three dungeon levels. 0 problems, 0 overlaps, 0 crossings.
- Golden: found by simwinD from 390 (with the first half's gear), 188 steps to 400; from section 1 simulated heroes reach the last chamber but none of 20,000 won. simall4: no errors, no stuck states, no loops.

## Night Dragon (Fighting Fantasy 52) — ff52
- Book: tools/ff52book. All 400 sections written and checked against full-section cuts of the page images; notes in NOTES.md. Four rulings shown at the start.
- Book rules as hooks only: bonus points, Time Track, Nemesis, Honour, meals and hunting, the Night Dragon's final scores, the magic armor, shield and swords, poison, Salve and Antidote, the Mirror, the Amulet, Dreamtime and its passages, mazes, drains, the pilgrims' highest-Attack-Strength fight, and the special foes.
- Map: tools/ff52map. Overland with eleven plans. 0 problems, 0 overlaps, 0 crossings.
- Golden: found by simwinD80 from section 1, 311 steps to 400. simall4: no errors, no stuck states; a rare loop at 332 (the antechamber's doors) is the book's own.

## Spellbreaker (Fighting Fantasy 53) — ff53
- Book: tools/ff53book. All 400 sections written and checked against full-section cuts of the page images; notes in NOTES.md. Three rulings (83, 144, 276).
- Book rules as hooks only: Faith, Infection, herbs and Sam's potions, the Heal-all, shops, Eclipse, the fens, the crypt's zombies and the special fights.
- Map: tools/ff53map. Overland with ten plans. 0 problems, 0 overlaps, 0 crossings.
- Golden: from 280 with carried gear, 93 steps to 400 (none of ~4,000 runs won from section 1). simall4: no errors, no stuck states, no loops.

## Legend of Zagor (Fighting Fantasy 54) — ff54
- Book: tools/ff54book. All 400 sections written and checked against full-section cuts of the page images; notes in NOTES.md. Two rulings (120, 260) plus a note on 373.
- Book rules as hooks only: four heroes, Magic Points and the Grimoire, Tower Chests, plagues, the timed race, shops, and the special fights.
- Map: tools/ff54map. Tower Island with six plans. 0 problems, 0 overlaps, 0 crossings.
- Golden: from section 1, 419 steps to 400. simall4: no errors, no stuck states, no loops.
## Deathmoor (Fighting Fantasy 55) — ff55
- Book: tools/ff55book. All 400 sections written and checked against full-section cuts of the page images; notes in NOTES.md. One ruling (351).
- Book rules as hooks only: eating, the shield, darkness, the fire in the Baron's house, the six jumps, the platforms, the lava cavern, the market, the Hopeless Hills and the special fights.
- Map: tools/ff55map. The lands west of Arion with seven plans. 0 problems, 0 overlaps, 0 crossings.
- Golden: from section 1, 291 steps to 84. simall4: no errors, no stuck states, no loops.
## Knights of Doom (Fighting Fantasy 56) — ff56
- Book: tools/ff56book. All 400 sections written and checked against full-section cuts of the page images; notes in NOTES.md. One ruling (64).
- Book rules as hooks only: Special Skills, Honor and days, weapons, armor and shields, fight actions (Holy Strike, Holy Oil, crossbow, lance, grenades), Engage in Battle, Dragon’s Hoard and the special fights.
- Map: tools/ff56map. Ruddlestone with seven plans. 0 problems, 0 overlaps, 0 crossings.
- Golden: from 23, 194 steps to 400. simall4: no errors, no stuck states, no loops.

## Magehunter (Fighting Fantasy 57) — ff57
- Book: tools/ff57book. All 400 sections written from full-section cuts of the page images and every target checked against its section's text; notes in NOTES.md. Three rulings (106, 399, 229).
- Book rules as hooks only: the two boxes and the Switch box, scalp-prickle switches, the ring's secret, crosses and circles, the Kallamehr hub, the markets, the bullet puzzle, the trap of 333, the flying carpet, the bird and the serpent, and the special fights.
- Map: tools/ff57map; the strange land with plans of the Margrave's castle, the town, Kallamehr and the Rangor Tower, and Al-Haddar's tale. Golden from 100, 24 steps.

- FF58 Revenge of the Vampire is skipped for now: every copy we have is the same scan, and on many spreads a black marker stroke across the middle hides words and "turn to" numbers (for example 33, 34 and 37), in the page images and the text layer alike. The guide can't be checked against the book until a clean copy is found.

## Curse of the Mummy (Fighting Fantasy 59) — ff59
- Book: tools/ff59book. All 400 sections written from the OCR and checked against full-section cuts of the page images; notes in NOTES.md. Three rulings (242, 177, 355); the scan lacks the page that begins 242.
- Book rules as hooks only: POISON (18 kills), the markets and Cranno's trade, the hidden-number rules (Khunam +30, the Fangs halve, hieroglyphs −20, the hidden room −100, Lopar ×30) and the typed answers, fire against the Mummies and animals, the Mummy hordes, the game of Tenet, Akharis's damage carried between fights, and the special fights.
- Map: tools/ff59map. The lands round the Desert of Skulls with plans of Rimon, the tomb's three levels and the Necropolis. 0 problems, 0 overlaps, 0 crossings.
- Golden: from 347 with gear, 78 steps to 400. simall4: no errors, no stuck states, no loops.

## Eye of the Dragon (Fighting Fantasy, Wizard Books 21) — ffe21
- Book: tools/ffe21book. All 407 sections written from the OCR and checked against full-section cuts of the page images; notes in NOTES.md. Three rulings (39, 135/247, 313).
- Book rules as hooks only: Littlebig fighting beside you, the five keys and the wall of weapons, the shops, the Flesh Grubs and the Plague Rats, the teleports, the Vampire's escape, the kris knife and the Black Dragon's gas.
- Map: tools/ffe21map. The labyrinth under the woodcutter's hut. 0 problems, 0 overlaps, 0 crossings.
- Golden: from 1, 213 steps to 400. simall4: no errors, no stuck states, no loops.

## Bloodbones (Fighting Fantasy, Wizard Books 26) — ffe26
- Book: tools/ffe26book. All 400 sections written from the OCR and checked against full-section cuts of the page images; notes in NOTES.md. Five rulings (193, 346, 139, 52, 215/337); the scan cuts off the Sewer Snake's Stamina at 193.
- Book rules as hooks only: Time Elapsed, the words and the noted number, the shops and the Gambling Pits, the typed puzzles, the jungle table, the ape and the lizard, the Usai tests, the spells, Nightdeath, Cinnabar's parrot and Quezkari's wards.
- Map: tools/ffe26map. Bone Island and the sea round it, with plans of the Port of Crabs, Mallan's Point, the tunnels under the cemetery, the Virago, the Sea Maiden, Blackscar's caves and the Temple of Quezkari. 0 problems, 0 overlaps, 0 crossings.
- Golden: from 300 with gear, 200 steps to 400. simall4: no errors, no stuck states, no loops.

## Howl of the Werewolf (Fighting Fantasy, Wizard Books 29) — ffe29
- Book: tools/ffe29book. All 515 sections written from the OCR and checked against full-section cuts of the page images; notes in NOTES.md, fixes in fix.txt. Rulings include the two printed numbers at 7 and 310.
- Book rules as hooks only: the CHANGE score and the six werewolf abilities, the noted numbers, the shops, the alarm, Van Richten fighting beside you, the cottage defense against the wolves, the pistol and crossbow, silver and magic weapons, Unnatural Vigour, the vodka, the lantern and the wet tinder.
- Map: tools/ffe29map. Lupravia, with plans of the Carnivale, the Gibbet Tree, Vereticus, the ruins, the windmill, the Tower of Maun, the Abbey, the caves and Castle Wulfen. 0 problems, 0 overlaps; one crossing, in the caves, where the book's tunnels pass over each other.
- Golden: from 1 with gear, 223 steps to 515. simall4: no errors, no stuck states, no loops.

## The Chasm of Doom (Lone Wolf 4) — lw4
- Book: tools/lw4book. All 350 sections from the Project Aon text; xcheck against the text (every "turn to", foe and loss) and dcheck (every "If you have the Kai Discipline / rank / item ... turn to" has its condition: 45 checked, 0 misses). One ruling (12: how much of Captain D'Val's equipment you may take).
- Book rules as hooks only: the Holmgard equipment (up to six, two unused choices for fewer; a second Chainmail Waistcoat or Shield is not added), the Kai ranks Aspirant, Guardian and Warmarn, the Wildlands where Hunting finds no food (25/171 to 120) and the Maaken Mines (no Hunting), Torches, Tinderbox and Firesphere, the crevasse at 22, the underwater fights (194, 234), the one-round charge (333), the first guard at 143, Gorn Cove from Fire on the Water (200).
- Map: tools/lw4map. Southern Sommerlund from Holmgard down the Ruanon Pike to Ruanon and the ruins of Maaken, with plans of Eshnar, Ruanon under siege, the Maaken Mines and the buried temple. 0 problems, 0 overlaps; two crossings in the mines, where the book's tunnels run at different depths (documented in place.py).
- Golden: new hero, 93 steps to 350. simlw: no errors, no stuck states, no loops. Browser walks (new hero at 1280, carried-on hero at 390 and 1280): no errors.

## Shadow on the Sand (Lone Wolf 5) — lw5
- Book: tools/lw5book. All 400 sections (Parts One and Two) from the Project Aon text; xcheck against the text and dcheck (every "If you have the Kai Discipline / rank / item ... turn to" has its condition: 55 checked, 0 misses); unit.js tests the confiscation, the knock-out fight, the poisoned wound, Limbdeath and the two number locks. No rulings.
- Book rules as hooks only: the Holmgard equipment (up to four), Kai ranks to Savant, the confiscation at 69 and the equipment found again at 14, Limbdeath (−3 Combat Skill, no shield, cured by Oede), the poisoned wound at 63 (−2 a section until a Potion of Laumspur), the fights where half the loss comes back and defeat is not death (20, 135, 161), the Cloeasian lock (58) and the code of the Tomb (331) typed in, the guard who only parries (4), the Kwaraz and Mindblast, the Itikar (double its losses), the gangplank (a 1 and you fall), the shops, the Sommerswerd lost and found again (350, 400), and items carried from earlier books (Crystal Star Pendant, Blue Stone Triangle, Onyx Medallion, an Elix fought before).
- Map: tools/lw5map. The Empire of Vassagonia from Barrakeesh across Lake Inrahim and the Dahir Pass to the Koos, Ikaresh and the Tomb of the Majhan, with plans of Barrakeesh, the Baga-darooz, the Grand Palace, Ikaresh and the Tomb. 0 problems, 0 overlaps; one crossing in the palace, where the secret passage runs inside the walls (documented in place.py).
- Golden: strong hero, 140 steps to 400. simlw: no errors, no stuck states, no loops (the harness now presses "Go on" when a potion has emptied the Backpack during a loss). Browser walks (new hero at 1280, carried-on hero at 390): no errors.
- Lone Wolf 4 fix: section 342 (the dive into the shaft) now stays where you are on the map, as the map spec already had it.

## Dead of Night (Fighting Fantasy 40) — ff40
- Book: tools/ff40book. All 400 sections written from the OCR and checked against full-section cuts of the page images; notes in NOTES.md. Five rulings (386: when the Sorcerer's prison traps you; 46: what "all your belongings" means; 369: what the Orc takes; 106: whether you lose your sword; 84/286 stated where the book is silent).
- Book rules as hooks only: the seven Talents (three chosen before paragraph 1, one lost at 174, one gained at 371), the EVIL score and its rolls, the Holy Water vials, the Potions of Heroism and Destiny, the Demon-Slaying sword (+4 against Demons), the farmhouse defence (where each of you stands, eight dice for the Skeletons), the Zombies and the Holy Water, the Seven Words of Akkarra and their points, the Baleful Eye's gaze, the floating knives, the two-wounds-in-a-row Servants, the Netherworld prison and the fight with Myurr (two attacks, Holy Water or an object each round, his Stamina kept when you come back).
- Map: tools/ff40map. Northern Gallantaria as on the book's own map, from Crowford north to the Cragrock Peaks, with plans of Crowford, Colton and the mill, Weddonbridge, the Land-Blight at Axmoor, Dunningham, the Netherworld and Myurr's tower. 0 problems, 0 overlaps; one crossing inside the Land-Blight, where the steps up to the hatch rise over the way to the dungeon (documented in place.py). The rooms of coloured doors are Doors of Teleportation, so moves between them are jumps.
- Golden: strong hero from the start, 115 steps to 400. simall4 and simff40 (random Talents, gear and rulings): no errors, no stuck states, no loops. unit.js: the Talent choice, the prison, the fight with Myurr across the object paragraphs, the farmhouse. Browser walks at 1280 and 390: no errors; map in play checked at both widths.

## Moonrunner (Fighting Fantasy 48) — ff48
- Book: tools/ff48book. All 400 sections written from the OCR, checked against full-section cuts of the page images, and every "turn to" cross-checked against the OCR; notes in NOTES.md. Two rulings (190: the Hand of Glory against several foes; 309: whether your weapon can be lost in the river).
- Book rules as hooks only: four Special Skills of nine chosen before paragraph 1 (lost at 46, 242, 321; one gained from the Mask of Belthegor); the Hours from Harbour Row (nine or more → 75); the manhunt's choices of places with the noted paragraphs (Priestsgate 64, Weathern Mill 93, the sewer 378); Belthegor's Curse; the Blood of Baron Milescu's free Luck test after every battle won, with the call to 49 and back; the Skull of Mora Tao's hunger; the Combat skill wounding every weaker foe; the Jai-Hulud's three dice; the Corpse Master's rats and Luck curse; the Chain of Argolis; Gruul's Notura and his six spells; the plague after each Fogwalker and the bell of Penkhull.
- Map: tools/ff48map. The Badlands with the Border River, plans of Blackhaven's streets (a street grid; every move runs along the streets), the Last Octopus and its temple, the Rohmer Theatre, Craven Asylum, Meinster Cemetery and the tomb, Weathern Mill, Penkhull and Hope's End. 0 problems, 0 overlaps, 0 crossings. The Baron Milescu paragraphs (24, 49, 136, 187, 209, 312, 352) are "stay" sections shown where you were.
- Golden: strong hero from the start with Acrobatics, Con, Sneak and Lock Picking, 127 steps to 99. simall4 and simff48 (random skills, items, words and rulings): no errors, no stuck states. unit.js: skill choice, Hours, Gruul's spells, the Blood and 49, the Jai-Hulud, Combat, the Chain, the Corpse Master, the river losses, the hungry skull. Browser walks at 1280 and 390: no errors; map in play checked at both widths.

## gd3 The Lord of Shadow Keep (Golden Dragon 3)
- Guide: all 300 sections from the text layer (a re-typeset PDF, so the text is the page); hooks for the dice game,
  the toll box, Charon, the golden egg, the password, the Giant Rat's poison, the Bronze Warrior's shock, the
  Basilisk's asps and the Ghoul's paralysis; Darkrobe's two-round fights carry his VIGOR; two rulings (136, 199).
- Engine (gdg.js): row kinds die and fn, PSI loss on a row, rounds/after fights, book.fmod, book.uses.
- Map: the land, the courtyard and lower Keep, the upper Keep; 0 problems, crossings and overlaps.
- Checks: simgd clean, golden win at 300, unit tests all OK, browser walks at 1280 and 390 clean.
- GD2 Temple of Flame is blocked: both copies lack page 26 (sections 62 to 64).

## gd4 The Eye of the Dragon (Golden Dragon 4)
- Guide: 310 sections; the twelve spells (offered ones as choices, the four anytime spells from the Character Sheet,
  the fight, the AGILITY roll and the FLEE), the shield, the Glove, the games of the Gloomviles, Chu's wager, the
  swim, the reset at 226. Engine: book acts, wound pauses, dice wounds, each-round checks, three-dice tests.
- Map: Thalios with the bay, the island and the Vault of Heroes; plans of the mansion, the Pantechnicon, the Citadel
  and the Palace. Checks: sims, golden (310), unit, map, browser walks.

## gd5 Curse of the Pharaoh (Golden Dragon 5)
- Guide: 301 sections; Ahmed's shop, the staff's bolts, the gambling den, the bet, the Mirror Warrior; ruling r190.
- Map: the desert of Khem; plans of Arkos, the tunnels under the hill and the pyramid. Checks as for gd4.

## gd6 Castle of Lost Souls (Golden Dragon 6)
- Guide: 309 sections; the six items for Slank, the Salve of Healing, the Luck Charm and potions, the cock fight, the
  Undine's PSI drain, blood thinning, the mists; ruling r62.
- Map: Lynton and the fete, the road west over the toll bridge and the Mungo Hills, the moors of Bosh; plans of the
  castle's ground floor and dungeon, and its upper floors and tower. Checks: sims, golden (309), unit, map, walks.

## gq8 Legion of the Dead (GrailQuest 8)
- Guide: 237 sections, the Dreamtime, the shop, six typed-in answers, the Sunstone ending, Friendly Reaction boosts;
  rulings r14, r84, rWrestle, rWelsh, rAlly.
- Map: Scotland from the maps at 8 and 36; the painted cave; the cave complex; the castle, its dungeon, the village,
  the Legion's headquarters and the Dreamtime. Checks: sims, golden (102), unit, map, browser walks.
- Also: GQ7's "Show your book" page jump fixed; British spellings in GQ7 and GQ8 text made American; GQ7 map labels
  kept inside their frames.

## Fixes before the Warlock adventures (2026-12-27)
- Lone Wolf 1-5: "Your book" opens each section on Project Aon (their books are the Project Aon .mobi editions).
- American spelling everywhere on screen (us.js).
- Map labels: checked in the app's real fonts; ~280 labels moved back inside their plans, 10 maps redrawn so no plan
  box lies over another, compass or scale bar moved clear of plans on 18 maps.
- Bad text: GQ3 Minch room from 142, GQ4/5 "null" in the fight log, House of Hell "Section NaN", and four guards against
  impossible states (CR3 beast and mutineers, Eye of the Dragon grubs, Knights of Doom battle strength).
- Gate: real map fonts, label frames, plan overlaps, labels in their own plan, bad text in every engine.
- Sources for FF2, FF9, FF10 and LW1 copied into the repo.
