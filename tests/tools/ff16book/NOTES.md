# FF16 Seas of Blood build notes (Puffin/Dell 300dpi scan cd14a255; img p-022..p-250 single pages)
Pipeline: /tmp/ff16 (hdr2/hdr3/rhocr->rh.json from txt first line/align/force.json/build_secs -> secs.json, pg.json)
Helpers planned (head.js): LOG(n) add days (+1 Stamina per day rest); CR3(y,n) = roll 3d6, < CREW STRENGTH -> y else n;
 CREW(n) crew strength change (max initial); CSK(n) crew strike change; SLV(n) slaves; CFIGHT(name,strike,strength,{win,esc}) custom crew battle fn;
 start: roll crew strike 1d6+6, crew strength 2d6+6 (book0.begin rolls if missing), gold0 20, sword etc.
Sections written: w/s1a.js 1-60 ...
Sections 1-60 in w/s1a.js. CYC(foe, you) tracks Cyclops stamina F.cyc and your st. log>50 test. K('final') 36: gold round down to hundreds /2 -> goto (>400 -> 400). K('recruit',{p,to}). K('ogre') punch-out first hit wins, bet up to 50. K('loseBet'), K('stI'). K('slaveSell',{p}) all slaves *p.
s1b 61-120 done. Need: K race{win}, winBet{m}, r3st, crewRoll{d}, SK with 'lt' (less than strictly) - check engine skill test semantics; leech postRound; awk onWound; 109 barge strength check image; 63 awkmute stats check image
s1c 121-180 done. Need K setSt{n}, logEven test, CFIGHT myMod, recruit to:null (inline, continue). 63 Awkmute 8/8? check; 168 Krell sk? check; 109 barge st 8? check; 143 merc st? check; 159 warship st? check
s1d 181-240 done. K bet{g,sl} race; f:albion flag (where learned? search 'Albion'); 181 barge strike check image
s1e 241-300 done. stDie2 (2d6 stamina loss); CYC start 16 -> win 311; cycStart: no weapon (sword taken). 292 gold check image (110?). bet set B (270: 321/348/362)
All 400 written (s1a..s1g). CR3 modifiers: f:ghostBless -2, f:sacks4 -4, f:sprites roll 2 dice, f:spriteCurse always fail. 395 uses f:toRoc set at 257 (unset at 246). 390/292 gold 110? check images.
TODO: head.js helpers + tail.js fns: recruit{p,to}, recruitDie, slaveSell{p}, slaveDice, stI, loseBet, winBet{m}, bet{g,sl,set}, race/raceRes, ogre, wild, cycStart/cycEnd, CYC, final, setSt, crewRoll{d}, r3st, abbotSword(+2 skill weapon), awk onWound, leech postRound, staff onHit (Awkmute's Staff), logEven/log>50 tests, CFIGHT fn loop (myMod, esc), stDie2.
