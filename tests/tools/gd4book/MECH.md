# GD4 Eye of the Dragon: mechanics found while reading (keep across compaction)
- Kit: sword, Orb of Illumination, hipflask of fresh water, 10 GP. VIGOR 2d6+20, PSI 1d6+3, AGI 1d6+3.
- 12 spells, each once: Burning Tiger, Befuddle, Gust of Wind, ESP, Mind Shield, Mirage, The Deadly Swarm, Seance
  (when offered); Dagger of the Mind (start of any fight: foe -2), Invulnerability (negate one round's wound; or on
  FLEE), Dodge (auto-pass any AGILITY roll; or FLEE), Healing (+15, not in a fight) at any time.
- 3: Kraken row 4-6 "roll two dice, lose that many" (needs dice tap). 66/94: THREE dice vs AGILITY.
- 15 Finger of Fate (1 regain a spell, 2 ->226, 3 -3 VIG, 4 lose a spell, 5 +3 VIG, 6 lose an item); needs >=1 spell
  and an item besides sword/Orb; repeatable; back to 42 or on to 208.
- 42 games: Mix-Up 235, Finger of Fate 15, Jacks 77. 77 Jacks: roll die = max caltrops, -2 VIG each taken; opponent
  rolls one die; he beats you 267, you win 118, draw 159.
- 69 shield: on any hit, roll one die, 6 = no wound that round.
- 82 Kraken ink: fill a bottle/flask (replaces contents; e.g. flask now Kraken ink).
- 87 swim: each item except sword, Orb, Glove of Unerring Dexterity: roll one die, 1-4 lost.
- 89 malignant ghost: 2 dice x2 vs current VIGOR; more = dead, else 242.
- 92 unarmed (no sword): foe loses 2 per hit; Glove of Unerring Dexterity +1 to all combat rolls.
- 6/261 shell game with Chu (Mirage cheat). 4 AGILITY < 4 -> 143 else 52.
- Items so far: Arena ticket (ivory, 56), Wristband of Fire, black leather reins, golden apple, bottle of vinegar,
  Potion of Wind Walking, silver figurine (pearl eyes), jewelled harp, tuning fork, unidentified potion in alabaster
  jar (= Potion of Strength), Mantiss's gauntlet, electrum locket, wooden flask potion (25 weightless), shield.
- Written so far: w/s.js defs 1-130. Helpers there: cast(s), sp(label, s, n), nos(...), agi3, item constants.
- Needed in engine: test dice:3; fight row {youDice:2}; fight 'go' rows; anytime spells (book.acts in fight/test/flee,
  book.uses sheet); shield roll on a hit; book.test 'spell:X'. Hooks needed: cast, fof (15), jacks (77), ink (82),
  swim (87), fright (89).
- 79: neither Befuddle nor Dagger left: guide lets the Orb go (241) - not in the book; note it.
- 110 Kraken carry 'kraken' into 3 (free FLEE by the tunnel). 53 guards carry 'guards' -> 196 ... 126 last one.
- 153 plank: fight check each round (engine 'check'); 43 flee must keep carry 'devil'. 138 roll plus +1 with glove. 149 snap: sword broken -1; 160 broadsword -1; glove +1.
- 199: wooden flask = Potion of Wind Walking (also counts as WIND? 25 drinks 'wooden flask'). Decide: WIND item name used in 52/111/148/155/179; 199 gives 'wooden flask'. Make 199 give WIND? 25 (drink wooden flask, walk on air) is reached from 148/179 'Potion of Wind Walking'. So treat wooden flask AS the Potion of Wind Walking: 199 gives WIND.
- defs 1-262 written. More hooks: wager (161, sets item at stake; 'f:canWager'), wash (162, 'f:hasLiquid'), snap (149,
  sword -1), loseGold (165), reset (226: back to start, normal scores, kit, all spells), mixup (235), wonShip (261).
- 236 glove: flag glove; +1 combat; double 6 kills. 160 broadsword -1. 149 snapped sword -1 'until repaired'.
- 240 Ligea; 253 golden apple bite drains it (then 35 has golden apple? - no, apple gone).
- canWager/hasLiquid must be set by book.test hooks instead of flags: use test names 'canWager','hasLiquid'.
- defs 1-310 all drafted. More hooks: payItem/hasSpare (267), loseWager (286), lose2 (301: lose two items, then MS
  spell is cast - but 301 casts MS 'activate your Mind Shield' even if used? ruling), orbBack (306), reset (226).
- 270 flee with hurt 12 on a failed roll (engine flee 'hurt'). 291 Mantiss starts at 3 (fight {start}) -> use vig 3.
- 8 follows 239/309: 'other Kappa' -> 309 carry kap5 (12/12) vs 5 (9/12). 8 lists 9/12 names: fix to read carry.
- 281: pirate ghost only if you found his body (seen:218); beggar only if dead (book: spell wasted otherwise).
- ENGINE DEV COPY: /tmp/gd4/gdg.js (do not edit working gdg.js while the GD3 gate runs). sims: /tmp/gd4/simgd.js, simwinK.js point to it.
- golden: /tmp/gd4/golden_gd4.json (removed from /tmp/rt/golden until gd4 deploys). WAY in it. unit t/unit.js ALL OK. sims clean.
- maps: use MAPDIR=/tmp/gd4/mapdir/ node /tmp/gd4/putmap.js gd4 (not the working copy while a gate runs). Full maps2 incl gd4 saved at /tmp/gd4/maps2_with_gd4.js
- dev root /tmp/gd4/root (copy of app + gd4). full.js: /tmp/gd4/full.js
