/* Tunnels & Trolls rulesets for guided play and the T&T sheet.
   Each hero carries c.ed: '1' (1975), '5' (1979), '5.5' (2005), '7' (7th and 7.5, 2005-2008), 'd' (Deluxe, 2015).
   Sources: the rulebooks themselves (1st edition reprint, 5th edition, 7.5 edition, Deluxe). */
window.TTR = (function(){
const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
const A6 = ['ST','IQ','LK','CON','DEX','CHR'];
const A8 = ['ST','CON','DEX','SPD','IQ','LK','WIZ','CHR'];
/* spell level and cost per edition (spells the guided books use) */
const SP5 = {TTYF:[1,6], WOW:[1,1], OTII:[1,4], OMNI:[2,5], HH:[2,10], CE:[2,6], CF:[3,7], SY:[3,15], BP:[3,8], FP:[3,8], FLY:[3,7], SMOG:[4,11], PP:[4,12], MP:[5,39], HTP:[2,8], KK:[1,2], OGA:[1,5], PB:[1,1]};
const SP1 = {TTYF:[1,6], WOW:[1,1], OTII:[1,4], HH:[1,10], OMNI:[2,5], CE:[2,6], CF:[3,7], SY:[3,9], BP:[3,8], FLY:[3,7], SMOG:[4,11], PP:[4,12], MP:[5,39], HTP:[2,8], KK:[1,2], OGA:[1,5], PB:[1,1]};
const SP7 = {TTYF:[1,6], WOW:[1,2], OTII:[1,4], OMNI:[2,5], HH:[2,10], CE:[2,6], CF:[3,7], SY:[3,15], BP:[3,9], FP:[3,11], FLY:[3,7], SMOG:[4,11], PP:[4,24], MP:[5,39], HTP:[2,8], KK:[1,2], OGA:[1,5], PB:[1,1]};
const SPD = {TTYF:[1,6], WOW:[1,2], OTII:[1,4], OMNI:[2,5], HH:[2,10], CE:[2,6], CF:[3,7], SY:[3,15], BP:[3,9], FP:[3,8], FLY:[3,7], SMOG:[4,20], PP:[4,24], MP:[5,39], HTP:[2,8], KK:[1,2], OGA:[1,5], PB:[1,1]};
/* kindred multipliers: [ST, CON, DEX, SPD, IQ, LK, WIZ, CHR] */
const KIN7 = {Human:[1,1,1,1,1,1,1,1], Dwarf:[2,2,1,1,1,0.67,1,1], Elf:[1,0.67,1,1,1.5,1.5,2,2], Hobb:[0.5,2,1.5,1,1,1.5,1,1], Fairy:[0.25,0.25,2,1,1,2,2,2], Leprechaun:[0.5,1,1.5,1,1.5,1.5,1,1]};
const KIND = {Human:[1,1,1,1,1,1,1,1], Dwarf:[2,2,1,1,1,0.75,1,1], Elf:[1,0.67,1.33,1,1.5,1,1.5,1.5], Hobb:[0.5,2,1.5,1,1,1.5,1,1], Fairy:[0.25,0.25,1.75,1,1,1.5,2,1.5], Leprechaun:[0.33,0.67,1.5,1,1.25,1.5,1.5,1]};
const LV1 = [0,0,1000,3000,7000,15000,25000,40000,60000,80000,100000,125000,150000,200000,300000,500000,750000,1000000];
const LV5 = [0,0,1000,3000,7000,15000,25000,45000,70000,100000,140000,200000,280000,400000,550000,750000,1000000];
const E = {
  '1': {id:'1', name:'1st edition', year:1975, short:'1st ed.',
    blurb:'The original rules these early solos were written for. Every saving roll is on Luck, wizards fight with daggers and get no combat adds, and monsters hit hardest in the first round.',
    attrs:A6, taro:false, adds:['ST','LK','DEX'], low:true, wizNoAdds:true, wizDice:1,
    sr:{min:5, luckOnly:true, apFail:false}, spite:false, mon:'1e', warArmor:1, warAdds:false, warDice:false,
    level:'ap', lvTable:LV1, buy:false, stat:'ST', spells:SP1, need:{1:[0,8],2:[12,9],3:[14,10],4:[16,11],5:[18,12]},
    reduce:'wizard', castSR:false, spellAP:2, rogueSpells:'none', kin:null, apWin:'perLevel'},
  '5': {id:'5', name:'5th edition', year:1979, short:'5th ed.',
    blurb:'The classic rules most players know. Six attributes, spells cost Strength, warriors double their armor, and you level up by adventure points.',
    attrs:A6, taro:false, adds:['ST','LK','DEX'], low:true, wizNoAdds:false, wizDice:2,
    sr:{min:5, apFail:true}, spite:false, mon:'5e', warArmor:2, warAdds:false, warDice:false,
    level:'ap', lvTable:LV5, buy:false, stat:'ST', spells:SP5, need:{1:[10,8],2:[12,9],3:[14,10],4:[16,11],5:[18,12]},
    reduce:null, castSR:false, spellAP:1, rogueSpells:'l1', kin:null, apWin:'mr'},
  '7': {id:'7', name:'7th edition (7 and 7.5)', year:2005, short:'7th ed.',
    blurb:'Eight attributes with Speed and Wizardry, spells cost WIZ, every 6 in a fight does spite damage, your level comes from your best attributes, and you add your level to a saving roll you miss.',
    attrs:A8, taro:true, adds:['ST','DEX','SPD','LK'], low:true, wizNoAdds:false, wizDice:2, wizHeavy:'noAdds',
    sr:{fumble:true, levelAdd:true, apFail:true}, spite:true, mon:'fixed', monRound:'ceil', warArmor:2, warAdds:true, warDice:false,
    level:'type', buy:true, stat:'WIZ', spells:SP7, need:{1:[10,10],2:[12,12],3:[15,15],4:[19,19],5:[24,24]},
    reduce:'wizard', castSR:true, spellAP:1, rogueSpells:'l1', kin:KIN7, kinRound:'down', apWin:'mr'},
  'd': {id:'d', name:'Deluxe', year:2015, short:'Deluxe',
    blurb:'The newest rules. Eight attributes, spite damage, warriors roll an extra die per level, humans get a second try at a missed saving roll, and you raise attributes with adventure points.',
    attrs:A8, taro:true, adds:['ST','LK','DEX','SPD'], low:false, wizNoAdds:false, wizDice:2, wizHeavy:'noAdds',
    sr:{fumble:true, floor4:true, human2nd:true, apFail:true}, spite:true, mon:'fixed', monRound:'floor', warArmor:2, warAdds:false, warDice:true,
    level:'max', buy:true, stat:'WIZ', spells:SPD, need:{1:[10,10],2:[12,12],3:[14,14],4:[16,16],5:[18,18]},
    reduce:'wizard', castSR:false, spellAP:1, rogueSpells:'any', kin:KIND, kinRound:'deluxe', apWin:'mr'}
};
E['5.5'] = Object.assign({}, E['5'], {id:'5.5', name:'5.5 edition', year:2005, short:'5.5 ed.', attrs:A6.concat('SPD'), adds:['ST','LK','DEX','SPD'],
  blurb:'Ken St. Andre\'s 2005 update of the 5th edition, with Speed added.'});
const GUIDED = ['1','5','7','d'];
const R = c => E[String(c && c.ed || '5')] || E['5'];
const isType = (c, t) => String(c.type||'').toLowerCase().includes(t);
const isWar = c => isType(c,'warrior');
const isWiz = c => isType(c,'wiz') || isType(c,'magic');
const isRogue = c => isType(c,'rogue');
/* character level */
const LVLATTR = {warrior:['ST','DEX','SPD','LK'], wizard:['DEX','IQ','WIZ','CHR'], rogue:['DEX','IQ','WIZ','LK']};
function levelOf(c){
  const r = R(c);
  if(r.level==='max'){ return Math.floor(Math.max(...r.attrs.map(k => num(c.at[k])))/10); }
  if(r.level==='type'){ const ks = isWar(c) ? LVLATTR.warrior : isWiz(c) ? LVLATTR.wizard : LVLATTR.rogue; return Math.floor(Math.max(...ks.map(k => num(c.at[k])))/10); }
  return Math.max(1, num(c.lvl) || 1);
}
const lvl = c => Math.max(1, levelOf(c));
/* personal (combat) adds */
function adds(c){
  const r = R(c);
  if(isWiz(c) && r.wizNoAdds) return 0;
  if(isWiz(c) && r.wizHeavy && num(c.wpn && c.wpn.d) > 2) return 0;
  let a = 0;
  for(const k of r.adds){ const v = num(c.at[k]); if(v > 12) a += v-12; else if(r.low && v < 9) a -= 9-v; }
  if(isWar(c) && r.warAdds) a += lvl(c);
  return a;
}
const addsNote = c => { const r = R(c); return `${r.adds.join(', ')}: +1 per point over 12${r.low?', −1 per point under 9':''}${r.warAdds?'; warriors add their level':''}${r.wizNoAdds?'; wizards get none':''}`; };
/* extra weapon dice: Deluxe warriors roll one more die per level in melee */
const warDice = c => (R(c).warDice && isWar(c)) ? lvl(c) : 0;
const armMul = c => (isWar(c) && R(c).warArmor === 2) ? 2 : 1;
/* saving rolls */
function daro(d6){ const r=[]; let a=d6(), b=d6(); r.push(a,b); while(a===b){ a=d6(); b=d6(); r.push(a,b); } return r; }
function oneSR(r, c, L, attr, d6){
  const dice = daro(d6), s = dice.reduce((x,y)=>x+y,0), need = 15 + 5*L, val = num(c.at[attr]);
  const fumble = r.sr.fumble && dice[0] + dice[1] === 3 && dice.length === 2;
  let ok, how = '';
  if(fumble){ ok = false; how = 'a roll of 3 always fails'; }
  else if(r.sr.min && s < r.sr.min){ ok = false; how = `the dice must show at least ${r.sr.min}`; }
  else if(r.sr.floor4 && s < 4){ ok = false; how = 'the dice must show at least 4'; }
  else { ok = s + val >= need; if(!ok && (r.sr.levelAdd || (c.g && c.g.flags && c.g.flags.lvAdd)) && s + val + lvl(c) >= need){ ok = true; how = `saved by adding your level (${lvl(c)})`; } }
  return {dice, s, need, val, tot: s + val, ok, fumble, how};
}
function sr(c, L, attr, d6){
  const r = R(c); let a = attr || 'LK', swap = '';
  if(r.sr.luckOnly && a !== 'LK'){ swap = `${a} roll made on Luck (1st edition)`; a = 'LK'; }
  if(!(a in c.at) && a === 'SPD') a = 'DEX';
  if(!(a in c.at) && a === 'WIZ') a = 'IQ';
  let x = oneSR(r, c, L, a, d6), first = null;
  if(!x.ok && !x.fumble && r.sr.human2nd && String(c.kin||'Human') === 'Human'){ first = x; x = oneSR(r, c, L, a, d6); x.how = `missed with ${first.tot}, then made it on a human's second try`; if(!x.ok) x.how = `missed twice (${first.tot}, then ${x.tot})`; }
  const ap = (x.ok || r.sr.apFail) ? x.s * L : 0;
  return Object.assign(x, {attr:a, L, ap, first, swap});
}
/* chance of making a saving roll (for advice on the roll screen) */
function chance(c, L, attr){
  const r = R(c), val = num(c.at[attr||'LK']), need = 15 + 5*L, lv = r.sr.levelAdd ? lvl(c) : 0;
  let p = 0, pf = 0;
  /* the same walk as rolling it out (doubles add and roll again, up to six times), done level by level so it stays quick */
  let cur = new Map([[0, 1]]);
  for(let depth = 0; depth <= 6 && cur.size; depth++){ const next = new Map();
    for(const [acc, pr] of cur) for(let a=1;a<=6;a++) for(let b=1;b<=6;b++){ const q = pr/36, t = acc+a+b;
      if(depth===0 && r.sr.fumble && a+b===3){ pf += q; continue; }
      if(a===b && depth<6){ next.set(t, (next.get(t)||0) + q); continue; }
      if(r.sr.min && t < r.sr.min) continue; if(r.sr.floor4 && t < 4) continue;
      if(t + val + lv >= need) p += q; }
    cur = next; }
  if(r.sr.human2nd && String(c.kin||'Human')==='Human') p = p + (1 - p - pf) * p;
  return Math.round(p*100);
}
/* monsters */
function monDice(c, mr, mr0){
  const r = R(c), m = r.mon==='fixed' ? (mr0 != null ? mr0 : mr) : mr;
  if(r.mon==='1e'){ const t = [[9,0],[15,1],[20,2],[25,3],[30,4],[40,5],[50,6],[60,7],[75,8],[99,9]]; for(const [hi,d] of t) if(mr <= hi) return d; return 10 + Math.floor((mr-100)/10); }
  return Math.floor(m/10) + 1;
}
function monAdds(c, mr, turn){
  const r = R(c);
  if(r.mon==='1e') return (turn||1) <= 1 ? Math.floor(mr/2) : Math.floor(mr/4);
  return r.monRound==='floor' ? Math.floor(mr/2) : Math.ceil(mr/2);
}
/* spells */
const spellTable = c => R(c).spells;
const spellLvl = (c, k) => (R(c).spells[k] || [9])[0];
const spellBase = (c, k) => (R(c).spells[k] || [0,99])[1];
function spellCost(c, k){
  const r = R(c); let n = spellBase(c, k);
  if(r.reduce==='wizard' && isWiz(c)) n -= Math.max(0, lvl(c) - spellLvl(c, k));
  return Math.max(1, n);
}
const spellNeed = (c, L) => R(c).need[L] || [99,99];
const canLearn = (c, k) => { const s = R(c).spells[k]; if(!s) return false; const [iq, dx] = spellNeed(c, s[0]); return num(c.at.IQ) >= iq && num(c.at.DEX) >= dx; };
const stat = c => R(c).stat;
/* attributes */
function rollAttr(roll3){ let r = roll3(), all = r.slice(), t = r.reduce((a,b)=>a+b,0), triple = r[0]===r[1] && r[1]===r[2]; let spec = triple;
  return {r, all, t, spec}; }
function rollTaro(roll3){ let r = roll3(), all = r.slice(), t = r.reduce((a,b)=>a+b,0), spec = false;
  while(r[0]===r[1] && r[1]===r[2]){ spec = true; r = roll3(); all.push(...r); t += r.reduce((a,b)=>a+b,0); }
  return {r: all, t, spec}; }
const kinList = c => R(c).kin ? Object.keys(R(c).kin) : ['Human'];
function kinMul(c, k){ const r = R(c), t = r.kin && r.kin[c.kin||'Human']; if(!t) return 1; const i = A8.indexOf(k); return i < 0 ? 1 : t[i]; }
function applyKin(c, k, v){ const m = kinMul(c, k), r = R(c); if(m===1) return v; const x = v*m;
  if(r.kinRound==='deluxe') return m > 1 ? Math.floor(x) : Math.ceil(x); return Math.round(x); }
/* advancement */
const lvTable = c => R(c).lvTable || LV5;
const levelForAP = (c, ap) => { const t = lvTable(c); let L = 1; for(let i=2;i<t.length;i++) if(num(ap) >= t[i]) L = i; return L; };
const buyCost = (c, k) => 10 * Math.max(1, num(c.at[k]));
const winAP = (c, mr0) => R(c).apWin==='perLevel' ? Math.max(1, Math.round(mr0 / lvl(c))) : mr0;
return {E, GUIDED, R, num, isWar, isWiz, isRogue, levelOf, lvl, adds, addsNote, warDice, armMul, sr, chance, monDice, monAdds,
  spellTable, spellLvl, spellBase, spellCost, spellNeed, canLearn, stat, rollAttr, rollTaro, kinList, kinMul, applyKin, levelForAP, lvTable, buyCost, winAP, A6, A8};
})();
