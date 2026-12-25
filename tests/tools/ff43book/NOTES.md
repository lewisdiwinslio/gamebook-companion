# The Keep of the Lich-Lord (FF43): build notes
- Scan: one copy only, 400 dpi two-up, split into single pages. Near the end the page order is scrambled (pages 251-260 hold 388-391, 331-333, 310-312, 329-330 and 288-290); build_secs.py gives text above a page's first header to the section before it.
- Every section was read on full-section cuts of the page images (fs/ sheets made by full.py) and every "turn to" checked; a script compared every target in the text layer with the guide, and each mismatch was settled on the page image.
- Numbers lost in the binding: the Stamina restored at 94 (the guide restores 3) and Lord Mortis's Stamina at 250 (a leading 2 shows; the guide gives 20). Both are rulings.
- Build: bash build.sh writes books/ff43.js; extra.js lists the gotos made inside book hooks, and edges.txt is that list for the golden-path search.
