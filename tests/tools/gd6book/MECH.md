# GD6 Castle of Lost Souls: notes across compaction
- Kit: sword, tinderbox, 30 GP; Jasper gives the phial with Elvira's tear. Six components: crystal ball, four leaf
  clover, ashes of a saint, hair of a nun, metal fragment from a chivalrous knight's armor, the tear.
- Plain GD rules. Engine dev copy /tmp/gd6/gdg.js (from /tmp/gd4/gdg.js). Do NOT touch /home/claude/gamebook while
  the GD4+GD5 gate runs (/tmp/gate_gd45.log).
- 33 Undine: on each hit a PSI roll; fail = -1 PSI; PSI 0 -> 116 (engine: hit check with failFn).
- 22 Lion: flee after 3 rounds -> 24. 28 robbers: FLEE hurt 9 -> 219; kill another -> 128.
- 4/25 mirror maze: N/S/E/W choices.
- defs 1-85 written. Engine needs: fight 'person' (win sets f:slew), 'yield' (submit option -> to), hitCheck with
  failFn 'undine' (PSI -1; PSI 0 -> 116), rounds/after + win (84 Chonchons, 7 rounds -> 283). Salve of Healing: 4 uses
  (book.uses, sf.salve count), +4 after a fight (rule: any time not in a fight).
- Hooks: stashBack (30), vig53 (five dice vs VIGOR -> 163 else 71), lose76 (lose one component + money), cockfight
  (77: wager up to 3 on bantam 99 / tattered 247). 49 needs f:bribe3 (bribe amount >= 3 - set in the bribe section).
- 46 f:leftClover / f:leftTear (set where you leave them on Slank's mask). 82 f:slew (any person killed except the
  fat cutpurse).
- 54 inn fight from 'inn' carry; 59 robber from 'robber59'.
- defs 86-130 written. Engine in /tmp/gd6/gdg.js now: plusRound, foeDmg hook, person -> F.slew & F.wins, hitCheck
  with failFn, generic check message. Hooks added: cockWin (99: twice the bet less 1), (Potion of Strength via book
  acts in fight + foeDmg). 119 curse flag cursed1 (-1 combat, smod/fmod). 123 f:cobraBit (set when the cobra hits).
- 95 'return to the last entry you were reading' = a healing potion (+6) - make it a book.uses item; def(95) is never
  reached by turn-to? find who sends to 95.
- 128 -> 59 one robber left: 59 should read from 'robbers' carry (fix 59 to list 4 robbers from:'robbers').
- 28 is after one robber falls (from where? find the first robber fight).
- defs 131-175. Hooks: newSword (148: buy a sword for 15 GP or one Salve dose), mistTake (158: the mists take the
  quest items; stash in sf; 30 stashBack returns them), loseGold, loseSword (174: sword gone, dagger -1 until a new
  sword), Potion of Dazzling Speed (+1 one fight) and Potion of Strength (4 per wound one fight): fight acts.
- 161 inn fight carry 'inn161' - 54 is the 'one falls' after 190? check: 54 from:'inn' -> rename consistently.
- 86/175 adventurers carry 'assail'; 28/128/59 robbers carry 'robbers'.
- defs 176-220. Hooks: wishVig (182: wounded -> full; else normal +1), cutpurse (193: charm stolen if bought, else all
  money), volley (198: five arrows each one die >=3 hit; >=3 hits -> 233 else 184). 208 gives a ball only if none.
  205: has a sword (sword or new sword).
- defs ALL drafted (1-309). Remaining hooks: salveGone (267 all salve used), vig268 (six dice vs VIGOR -> 29 else 218),
  inn270 (carry to 54's foes), pouch (228: PSI +2 above normal: psi and psiN +2), bribe (261 num -> f:bribe3 if
  >=3, deduct), knifeBreak (265: no sword -> 2-point wounds), cockfight/cockWin/cockLose, cutpurse, wishVig, volley,
  newSword, loseSword, mistTake/stashBack, lose76, vig53, vig250, undine (failFn), pouch.
- Flags: luther (set at 180 when Luther explains; 303 asks if he explained the fragment+hair: set at 169), cobraBit
  (row flag), dazzNext (305: Dazzling Speed for the Undine fight), leftClover/leftTear, slew (person kills).
- Engine still to add: row {flag}, firstMod, afterFight (bleed: f:bleed and wounded -> one die more), roll acts
  (Luck Charm), fight acts (Potion of Strength, Dazzling Speed, Luck Charm), foeDmg (Strength, enchanted sword,
  broken knife unarmed 2). 54 from 'inn270'.
- Starting kit needs: sword, tinderbox, bow (198, 274, 301 use it), lantern (85, 111, 142), knife/dagger (41, 228).
  Check the Character Sheet: ITEMS sword, tinderbox (intro). Bow? 3 'unlimber your bow'. Decide kit from intro text.
- r62 ruling: at 62 with none of clover/tear/ball: a = trudge on to 84 (default), b = lost in the mists. 194/232: with nothing left to try, the hole kills you (book: "You cannot escape").
