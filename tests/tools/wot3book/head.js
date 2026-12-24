/* Mark Smith and Jamie Thomson, Usurper! (The Way of the Tiger 3, 1985). Sections 1 to 420.
   Game mechanics only: no text from the book is reproduced here; read each section in your copy.
   Step types are run by wotg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const ep = (n, why, o) => Object.assign({t:'ep', n, why}, o||{});
const stat = (k, n, why) => ({t:'stat', k, n, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n});
const drop = (...n) => ({t:'drop', n});
const skill = n => ({t:'skill', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const fate = (q, y, n, o) => Object.assign({t:'fate', q, y:A(y), n:A(n)}, o||{});
/* a roll of the dice: rows [lo, hi, steps] */
const roll = (q, n, ...rows) => { const o = rows.length && !Array.isArray(rows[rows.length-1]) ? rows.pop() : {}; return Object.assign({t:'roll', q, n, tbl:rows.map(r => [r[0], r[1], A(r[2])])}, o); };
const foe0 = (id, n, end) => ({t:'foeSet', id, n, end});
/* your attack: kind punch | kick | throw | shuriken | other; the foe's Defense against it and Endurance (kept from section to section by id) */
const atk = (kind, id, n, def, end, o) => { const s = Object.assign({t:'atk', kind, id, n, def, end}, o||{}); for(const k of ['win','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
/* his attack on you: your Defense, his damage */
const fa = (n, def, dmg, o) => { const s = Object.assign({t:'fa', n, def, dmg}, o||{}); for(const k of ['dead','miss','hit','then']) if(s[k]!=null) s[k] = A(s[k]); return s; };
const hurtFoe = (id, n, end, hurt) => ({t:'foeSet', id, n, end, hurt});
const bonus = (n, why) => ({t:'bonus', n, why});
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const lose = (n, q, o) => Object.assign({t:'lose', n, q}, o||{});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const opt = (q, ...o) => ch(q, ...o.map(x => [x[0], A(x[1])]), ['Leave it', []]);
const ACRO = ['skill:Acrobatics', '!f:brokenArm'], ARROW = 'skill:Arrow Cutting', POIS = 'skill:Immunity to Poisons', FEIGN = 'skill:Feigning Death', ESC = 'skill:Escapology', NEED = 'skill:Poison Needles', LOCK = 'skill:Picking Locks', CLIMB = 'skill:Climbing', SHUR = 'shur>=1';
const SHIN = 'skill:ShinRen', YUBI = 'skill:Yubi-Jutsu';
const AIG = 'Aiguchi the Weaponmaster', WW = 'The werewolf', GOL = 'The Golem of Flesh', LEO = 'The leopard';
/* Aiguchi in the Ring of Vasch-Ro: his attacks and your next choice */
const aigNext = (...o) => ch('Your next attack on Aiguchi.', ...o);
const FIEND = 'The Fiend from the Pit', TROLL = 'The Cave Troll';
/* the Fiend from the Pit: each blow uses a point of Inner Force (while you have one); a blow that lands sounds the Death-Knell (86) */
const fiendAtk = (kind, def, label, back, more) => [iff('ifc>=1', [stat('ifc', -1, 'Inner Force against the Fiend')], [note('You have no Inner Force left: you strike as hard as you can.')]),
  atk(kind, 'fiend', FIEND, def, 25, {label, noDmg:true, noIF:true, hit:86, miss:[fa(FIEND, 6, '2D', {id:'fiend', note:more}), ch('Your next attack on the Fiend.', ...back)]})];
const trollAtk = (kind, def, label, yd, again) => atk(kind, 'troll', TROLL, def, 20, {label, dmg:kind === 'kick' ? '1D+2' : '1D', winAt:8, win:170, then:[fa(TROLL, yd, '2D+2', {id:'troll', note:'It tries to crush you.'}), again]});
/* the factions of Irsmuncast you may still approach, and the assassination */
const FACT = (q) => ch(q || 'Approach another faction, or make your final preparations.', ['The Swordswomen of Dama', 296, '!f:met296'], ['The priesthood of the Temple of Time', 394, '!f:met394'], ['Try to kindle the rabble', 68, '!f:met68'], ['The merchants in their emporia', 184, '!f:met184'], ['Make your final preparations to assassinate the Usurper', 9]);
/* Scourge the Centaur Devil and the weakened Astaroth (30 with the statue of Dama, 198 with Doré le Jeune) */
const devilsEnd = (tag, astEnd, win) => {
  const sc = 'sc' + tag, as = 'as' + tag, A1 = tag + 'a', A2 = tag + 'b';
  S[A1] = {s:[ch('Kick Scourge the Centaur Devil (Inner Force does not affect him).', ['The Leaping Tiger kick', A1 + 'k'], ['Kwon\'s Flail', A1 + 'f', 'f:kwonsFlail'])]};
  const scf = [iff(ACRO, [fa('Scourge', 8, '2D+2', {id:sc, note:'He rears and smashes down his iron hooves.'})], [fa('Scourge', 7, '2D+2', {id:sc, note:'He rears and smashes down his iron hooves.'})]), to(A1)];
  S[A1 + 'k'] = {s:[atk('kick', sc, 'Scourge the Centaur Devil', 7, 22, {label:'The Leaping Tiger kick', noIF:true, win:A2, then:scf})]};
  S[A1 + 'f'] = {s:[atk('kick', sc, 'Scourge the Centaur Devil', 5, 22, {label:'Kwon\'s Flail', noIF:true, win:A2, then:scf})]};
  S[A2] = {s:[note('Scourge is banished to the spirit plane. Only Astaroth remains, much weakened.'), atk('punch', as, 'Astaroth, the Seventh Duke of Hell', 8, astEnd, {label:'The Iron Fist punch', win, then:[fa('Astaroth', 8, '3D', {id:as, note:'His champing jaws.'}), to(A2)]})]};
  return to(A1); };
