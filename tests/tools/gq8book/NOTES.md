# Legion of the Dead (GrailQuest 8): guide and map notes

Source: the PDF (116 pages, an Underdogs scan whose text layer drops lines). Sections 1 to 237, the Dreamtime
(sections 2 to 12 on page 110), the maps at 8 and 36, the castle map at 86, the dungeon map at 93, the village map at
106, the shop of 32 items, the DEATHOMETER and PIP TRIUMPHANT.

## Text and numbers
- Text layer parsed by parse8.py (headers forced in order; 223 split from 222 by hand), then every section aligned
  with an independent OCR of the page images (tesseract) into the complete texts the guide was written from.
- Every "turn to" number in the text layer against the OCR: only OCR noise; 66 to 78 checked on the image.
- Page numbers for "Show your book" from pg_min.txt (page numbers only: the GQ7 file had [page, half, y] lists, which
  broke the page jump; fixed at the same time).

## Puzzles (answers typed in, wrong numbers are refused)
- 20 to 70, 58 to 75, 82 to 100, 155 to 174, 178 to 190; the password at 188, Googlie-Bong Two Twenty plus 7, to 227
  (220 is the limbo of man-eating dinosaurs); 127's answer, Barney, to 157; 96's slab is self-assessed.

## Mechanics
- The maps at 8, 36, 86, 93 and 106 are offered as places to choose; the castle guard zone east of 150; the dungeon
  stairs at 98 are a transit only.
- The Sunstone: freeing the castle at 133 gives it; kept, it leads 235 to 237 PIP TRIUMPHANT, without it 236 to 57.
- 203: 2-4 to 189, 5-7 to 200, 8-10 to 151, 11-12 to 55. 111 to 64.
- Death at 14: one LIFE POINTS roll and back to the section you left, or a restart; kills hold for that life.
- Friendly Reaction rolls with the book's sure and doubled reactions (engine hook frBoost).
- Rulings: r14, r84, rWrestle, rWelsh, rAlly.

## Map
- Scotland from the maps at 8 and 36 (north of the river, the south bank, the forest and the dark castle, the valley
  forking to the plain, the village road, the horses, Loch Ness and the skull-shaped opening); the painted cave as its
  own two-dimensional chamber (its three passages come out at the hillside, the rock formation and the river: jumps);
  the cave complex, the Legion's headquarters and the dungeon on squared paper; the castle, the village and the
  Dreamtime from the book.

## Checks
- Unit tests (t/unit.js), random sims 8 x 300 with and without rulings (no errors, no stuck states, every section
  reached), golden winning path (102 taps, staged with chain8.sh and stages3.txt), browser replay at 1200 and 420,
  three random browser walks, every possible move on the map (checkall), labels (overlap.py, with BORDER=1 for labels
  crossing an inset's frame).
