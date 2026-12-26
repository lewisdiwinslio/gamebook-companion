# Curse of the Pharaoh (Golden Dragon 5): how the guide was built

- Source: a text PDF, cut into sections with mkcols.py and parse.py; all 301 sections found, in order. Every "turn
  to" matches a guide target apart from hooks (77, 127, 220, 252, 277). Two misprints: 179 prints no number for
  picking up the wine and an apple (the page image has none either; the guide sends you to 74, where you do just
  that), and 190 prints 214 for the fire-eater (ruling r190: 210 by default, 214 as printed).
- Hooks: Ahmed's Emporium (65), the staff's energy bolts (206, 262, 30, 239, 277, 8, 100, 231), the hidden
  equipment (24, 191), two Potions of Swiftness (77), the gambling den (127), the Mirror Image's equipment (136),
  the bet on your fight (178, 259), two dice against your VIGOR (220), the Mirror Warrior's VIGOR box (281, 224, 252),
  the items for Bos's altar (173, 248). Engine: fights that end when a foe is down to some VIGOR (63, 128: he
  surrenders after two wounds) or when yours falls under a mark (87, under 6: thrown out).
- Checks: simgd clean (every section reached, nothing stuck); golden win at 301 in 134 taps; t/unit.js all OK; map 0
  problems, 0 crossings, 0 overlaps; browser walks at 1280 and 390 clean.
