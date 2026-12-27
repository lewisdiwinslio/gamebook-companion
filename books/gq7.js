/* J. H. Brennan, Tomb of Nightmares (GrailQuest 7, 1986). Sections 1 to 224, Merlin's call, PIP TRIUMPHANT, the
   Dreamtime (d2 to d12), and the SECRET DOORS table (pages 186 and 187): a search in any section, one die, 4 or more.
   Magic from Pip's Combined Spell Book (page 179).
   Game mechanics only: no text from the book is reproduced here; read each section in your copy. Steps run by gqg.js. */
window.BOOKS = window.BOOKS || {};
(function(){
const PG={"1":[4,0,42.5],"2":[4,1,246.8],"3":[5,1,362.9],"4":[7,0,363.7],"5":[9,0,302.9],"6":[9,1,46.8],"7":[10,0,159.6],"8":[10,0,341.8],"9":[10,1,43.9],"10":[10,1,352.1],"11":[11,0,133.8],"12":[11,0,226.2],"13":[11,0,365.4],"14":[12,0,103.9],"15":[12,0,356.4],"16":[12,0,427.4],"17":[13,0,96.0],"18":[13,0,256.1],"19":[13,0,362.9],"20":[13,1,45.4],"21":[13,1,245.8],"22":[14,0,102.0],"23":[14,1,232.8],"24":[14,1,377.8],"25":[15,0,46.9],"26":[15,1,43.7],"27":[15,1,247.7],"28":[15,1,402.8],"29":[16,0,150.9],"30":[17,0,46.9],"31":[17,0,278.9],"32":[17,1,194.2],"33":[18,0,205.4],"34":[18,0,374.8],"35":[18,1,189.3],"36":[18,1,390.0],"37":[20,0,200.8],"38":[20,0,388.9],"39":[21,0,97.7],"40":[21,0,323.1],"41":[21,1,123.2],"42":[21,1,342.8],"43":[22,0,88.6],"44":[22,0,182.7],"45":[22,0,371.1],"46":[23,1,44.4],"47":[23,1,151.0],"48":[23,1,305.6],"49":[24,0,47.9],"50":[24,1,204.4],"51":[24,1,381.0],"52":[25,0,49.2],"53":[25,0,230.4],"54":[25,0,387.6],"55":[25,1,168.2],"56":[26,1,111.8],"57":[26,1,249.4],"58":[26,1,331.0],"59":[27,0,106.2],"60":[27,0,187.8],"61":[27,0,369.5],"62":[27,1,161.4],"63":[28,1,114.9],"64":[28,1,362.8],"65":[29,0,356.0],"66":[29,1,46.1],"67":[29,1,125.1],"68":[29,1,186.0],"69":[29,1,340.1],"70":[30,0,187.2],"71":[30,0,369.2],"72":[31,0,93.2],"73":[31,0,199.8],"74":[31,0,426.1],"75":[32,0,369.9],"76":[32,1,91.3],"77":[32,1,235.0],"78":[32,1,430.9],"79":[33,0,152.1],"80":[33,0,277.4],"81":[33,1,133.6],"82":[33,1,252.4],"83":[34,0,44.0],"84":[34,0,313.8],"85":[34,1,44.0],"86":[35,0,47.5],"87":[35,0,168.5],"88":[35,1,47.8],"89":[35,1,141.4],"90":[36,0,130.8],"91":[37,1,108.5],"92":[38,0,47.2],"93":[38,0,111.6],"94":[38,0,160.6],"95":[39,0,47.0],"96":[39,0,223.7],"97":[39,1,124.3],"98":[39,1,268.8],"99":[39,1,381.8],"100":[40,0,247.2],"101":[40,0,341.6],"102":[41,0,90.1],"103":[41,0,271.0],"104":[42,0,204.5],"105":[42,1,94.8],"106":[42,1,257.6],"107":[43,0,97.2],"108":[43,0,379.6],"109":[43,1,42.4],"110":[43,1,211.6],"111":[43,1,293.2],"112":[44,0,158.2],"113":[44,0,337.7],"114":[45,0,48.1],"115":[45,0,229.0],"116":[45,1,46.2],"117":[45,1,277.3],"118":[45,1,381.0],"119":[46,0,200.2],"120":[46,0,356.9],"121":[47,0,112.6],"122":[47,0,214.3],"123":[47,0,397.9],"124":[48,0,83.0],"125":[48,0,410.6],"126":[49,0,293.5],"127":[49,1,172.1],"128":[50,0,48.1],"129":[50,0,166.5],"130":[50,0,248.0],"131":[51,0,219.9],"132":[51,1,80.7],"133":[51,1,250.0],"134":[52,0,44.4],"135":[52,0,313.9],"136":[53,0,221.9],"137":[53,0,278.1],"138":[54,0,303.6],"139":[54,1,41.8],"140":[54,1,402.7],"141":[55,0,89.4],"142":[55,0,366.8],"143":[56,0,44.2],"144":[56,0,158.4],"145":[56,0,350.2],"146":[56,0,421.0],"147":[56,1,77.3],"148":[56,1,196.6],"149":[57,0,44.7],"150":[57,0,213.0],"151":[58,0,49.4],"152":[58,0,208.7],"153":[58,0,387.3],"154":[58,1,424.2],"155":[59,0,102.4],"156":[59,0,400.2],"157":[60,1,183.6],"158":[60,1,244.0],"159":[61,0,87.8],"160":[61,0,231.4],"161":[62,0,45.4],"162":[62,0,333.0],"163":[62,1,47.4],"164":[62,1,253.8],"165":[62,1,423.9],"166":[63,0,308.2],"167":[63,1,209.4],"168":[63,1,366.6],"169":[64,0,434.2],"170":[64,1,317.0],"171":[65,0,43.9],"172":[65,0,384.9],"173":[65,1,191.2],"174":[66,0,53.2],"175":[66,0,245.8],"176":[66,0,442.1],"177":[67,0,245.0],"178":[67,1,106.8],"179":[69,0,226.6],"180":[70,0,139.4],"181":[70,0,233.5],"182":[70,1,366.2],"183":[71,1,117.3],"184":[71,1,405.3],"185":[72,0,155.7],"186":[72,0,249.6],"187":[73,0,47.6],"188":[73,0,435.6],"189":[73,1,196.3],"190":[73,1,271.7],"191":[74,0,45.3],"192":[74,0,202.3],"193":[74,1,116.1],"194":[74,1,424.3],"195":[75,0,119.1],"196":[75,1,145.2],"197":[75,1,277.0],"198":[75,1,371.5],"199":[76,0,46.6],"200":[76,0,230.7],"201":[76,0,302.2],"202":[76,0,393.4],"203":[76,1,139.0],"204":[76,1,312.2],"205":[77,1,93.8],"206":[77,1,218.6],"207":[77,1,300.4],"208":[78,0,159.6],"209":[78,0,259.9],"210":[78,0,405.1],"211":[79,0,43.1],"212":[79,0,256.4],"213":[79,1,45.4],"214":[79,1,200.7],"215":[80,1,422.6],"216":[81,0,263.7],"217":[81,0,318.2],"218":[82,0,43.2],"219":[82,0,312.5],"220":[83,0,290.2],"221":[83,1,50.6],"222":[84,0,120.2],"223":[84,0,305.0],"224":[84,1,117.4]}; PG.start = 3;
const to = n => ({t:'goto', to:String(n)});
const A = x => x==null ? [] : Array.isArray(x) ? x.map(y => (typeof y==='string'||typeof y==='number') ? to(y) : y) : (typeof x==='object' && x.t) ? [x] : [to(x)];
const ch = (q, ...o) => ({t:'choose', q, o:o.filter(Boolean).map(x => [x[0], A(x[1]), x[2], x[3]])});
const note = x => ({t:'note', x});
const lp = (n, why) => ({t:'lp', n, why}), half = why => ({t:'lp', half:true, why});
const gold = (n, why) => ({t:'gold', n, why});
const item = (...n) => ({t:'item', n}), drop = (...n) => ({t:'drop', n});
const flag = (k, v) => ({t:'flag', k, v}), unflag = k => ({t:'unflag', k});
const iff = (c, y, n) => ({t:'if', c, y:A(y), n:A(n)});
const roll = (q, n, rows, o) => Object.assign({t:'roll', q, n, tbl:(rows||[]).map(r => [r[0], r[1], A(r[2])])}, o||{});
const fight = (foes, o) => { const f = Object.assign({t:'fight', foes}, o||{}); for(const k of ['win','lose','ko','ghost','dead','peace','bribed']) if(f[k]!=null) f[k] = A(f[k]); if(f.flee) f.flee = [f.flee[0], A(f.flee[1])]; return f; };
const fn = (f, o) => Object.assign({t:'fn', f}, o||{});
const end = (k, x) => ({t:'end', k, x});
const die = x => ({t:'die', x});
const secret = (q, too, no, alt) => Object.assign({t:'secret', q, to:String(too), no:A(no)}, alt ? {alt} : {});
const count = (k, n) => ({t:'count', k, n});
const S = {};
const def = (n, ...s) => { S[String(n)] = {s: s.flat()}; };
const WAKE = [fn('dreamBack')];
const once = (k, ...s) => iff('!f:got_' + k, [flag('got_' + k), ...s], []);
/* dice of LIFE POINTS lost: n dice, times mult */
const HURT = (q, n, why, mult) => [roll(q, n, [], {k:'hurt', luck:false}), fn('lossK', {k:'hurt', why, mult:mult || 1})];
/* the four entrances of Grott's Tomb, from outside */
const ENT = (q, skip, back) => ch(q, ...[['The first entrance, at 7', 7], ['The second entrance, at 17', 17], ['The third entrance, at 22', 22], ['The fourth entrance, at 51', 51]].filter(o => !(skip || []).includes(o[1])), back === false ? null : ['Retrace your steps to 47', 47]);
/* swimming the flooded chamber between 59 and 89: 2-4 back where you were, 5-8 you drown, 9-12 across */
const SWIM = (here, to9) => fn('swim', {here:String(here), to:String(to9)});
const TEMPLE = (crab) => ch('The Fish Temple.', ['Draw back the curtain, at 99', 99], ['A closer look at the murals, at 114', 114], crab ? ['Examine the chest, at 133', 133] : null, ['Try swimming back', [SWIM(89, 59)]]);
const STATUE = ch('The Statue Chamber.', ['Turn the statue north, to 95', 95], ['Turn the statue south, to 102', 102], ['Turn the statue west, to 113', 113]);
const GALLERY = (extra) => ch('The gallery.', ['The portraits, at 21', 21], ['The graveyard scenes, at 27', 27], ['Search the right-hand wall, at 38', 38], ['Search the left-hand wall, at 50', 50], ['The dark archway, at 69', 69], ...(extra || []));
const FORK115 = ch('The fork.', ['North-west, to 123', 123], ['North-east, to 131', 131]);
const FORK119 = ch('The fork.', ['South-west, to 138', 138], ['South-east, to 144', 144]);
const FORK121 = ch('The fork.', ['North-west, to 156', 156], ['South-west, to 165', 165]);
const ODE = n => [flag('ode'), flag('ode' + n), note('Keep your Death Ode for when you meet Grott the Hoddle: read it aloud before any spells or combat.')];

/* Merlin's call (pages 1 and 2 of the book) */
def('start', note('GOLDRUSH! Merlin has a little job for you: collecting money. His summoning spell is not coming out right.'), ch('Have you adventured through The Castle of Darkness?', ['Yes: you have your Dragonskin jacket', [item('Dragonskin jacket'), fn('jacket'), to(1)]], ['No', 1]));
def(1, note('Merlin\u2019s house this time is a roc\u2019s egg.'), ch('About this money you\u2019re going to collect.', ['You need the rules: turn to 2', 2], ['You know how to conduct yourself in a GrailQuest: turn to 3', 3]));
def(2, note('The rules card: LIFE POINTS (two dice times four, best of three tries), combat (EJ hits on 4 for +5), magic, bribery, Friendly Reactions, healing, sleep and EXPERIENCE. Then on to 3.'), to(3));
def(3, note('Grott the Hoddle owes Merlin fifty gold pieces, plus interest: just about everything he has. Your pack is ready: axe, knife, blanket, lantern, bandages, rope, cooking utensils, six sacks, oil, saw, climbing spikes, tent, clothes, tinderbox, boots, waterbag and food. And PIP\u2019S COMBINED SPELL BOOK (page 179). 10% collector\u2019s fees.'),
  item('Axe', 'Knife', 'Blanket', 'Lantern', 'Bandages', 'Rope', 'Cooking utensils', 'Sacks (6)', 'Container of oil', 'Saw', 'Climbing spikes', 'Tent', 'Change of clothes', 'Tinderbox', 'Change of boots', 'Waterbag', 'Food rations'), to(4));
def(4, note('Out of the roc\u2019s egg, along the causeway to the mainland, Cornwall, near Tintagel. Merlin points to a grey stone tower at the end of a second promontory, gives you a map, and scampers back.'), ch('The tower.', ['Walk to the landward end of its promontory, at 47', 47], ['Consult the map first, at 26', 26]));
def(26, note('The map: the keep to the west is a false keep; north, Strangulation Forest; east, Doomglug Swamp; and Grott\u2019s tomb, clearly marked. Grott is dead?'), to(47));
def(47, ch('Landward of the promontory: the neat little road runs west to the keep.', ['West, to 13', 13], ['East, inland, to 56', 56], ['North, up the coast, to 65', 65], ['South, down the coast, to 36', 36]));
def(13, ch('Westwards for nearly an hour, and the keep no nearer.', ['Continue west, to 77', 77], ['Turn back, to 47', 47]));
def(77, ch('Three steps on and the keep has vanished, road and all.', ['Continue west, to 60', 60], ['Backtrack, to 47', 47]));
def(60, note('The end of the promontory, sea on three sides, and no keep at all.'), to(47));
def(56, note('Squelchy and tropical: Doomglug Swamp.'), roll('Roll one die', 1, [[1, 3, [to(19)]], [4, 6, [to(31)]]]));
def(19, die('You sink.'));
def(31, note('A lizard man, with a trilling call that brings others.'), roll('How many more come: one die', 1, [], {k:'lizN', luck:false}), fn('lizmen'));
def(65, ch('North, the road runs into a gloomy forest.', ['Continue north, to 9', 9], ['Retrace your steps, to 47', 47]));
def(9, ch('Strangulation Forest: writhing vines and fungus. A battered signpost east: Honeysuckle Cottage.', ['Return south, to 47', 47], ['Continue north, to 40', 40], ['The path to Honeysuckle Cottage, to 71', 71]));
def(40, die('A vine snakes round your neck, and tightens.'));
def(71, ch('Honeysuckle Cottage, in a sea of nettles.', ['Hack your way to the ruin: two dice of stings, times two', [...HURT('The nettles: two dice, times two', 2, 'the nettles', 2), to(83)]], ['Backtrack to 9', 9]));
def(83, once('gkey', item('golden key')), note('Under a table in the ruin: a gold-coloured key, very oddly designed.'), to(9));
def(36, note('The road twists and turns to a signpost: GROTT\u2019S TOMB, and a cliff face with four entrances: a dead-end passage, a gloomy passage to a door, an open chamber with sealed double doors, and a single door in the rock.'), ENT('Grott\u2019s Tomb.'));

/* the four entrances */
def(7, ch('The first passageway: a hollow sound in the east wall, a dead end, and a small lever.', ['Pull the lever, at 44', 44], ['Return to 36', 36]));
def(44, note('A stone slab seals the corridor behind you: utter darkness.'), ch('Limited options.', ['Run at the slab with your head, at 24', 24], ['Wait patiently to starve', [die('You starve in the dark.')]], ['Push the lever back, at 68', 68]));
def(24, lp(-15, 'the stone slab'), to(44));
def(68, roll('Push the lever back: two dice, and note them', 2, [], {k:'lv1', luck:false}), roll('Again: higher than the first and it works', 2, [], {k:'lv2', luck:false}), fn('higher', {a:'lv1', b:'lv2', y:'74', n:'86', tie:'n'}));
def(86, die('Nothing happens, and you are sealed in.'));
def(74, note('The slab slides back, and you are out in the sunlight before the four entrances again.'), ENT('Grott\u2019s Tomb.'));
def(17, note('A short gloomy passage north to a door: DEATH LURKS BEYOND THIS PORTAL.'), ch('The door.', ['Try the door, at 62', 62], ['Another entrance: the first, at 7', 7], ['The third, at 22', 22], ['The fourth, at 51', 51], ['Retrace your steps, to 47', 47]));
def(62, note('A skeleton behind the door: a wired-up frightener. A hexagonal chamber, double doors north.'), ch('The hexagonal chamber.', ['Open the double doors, at 6', 6], ['Search for secret passages, at 12', 12]));
def(52, ch('The hexagonal chamber of crunching bones, double doors north.', ['Open the double doors, at 6', 6], ['Search for secret passages, at 12', 12]));
def(6, ...HURT('A spear trap: two dice of LIFE POINTS', 2, 'the spear'), ch('Kersplattt!', ['Back to 62 to reconsider', 62], ['Another try at the double doors, at 20', 20]));
def(20, ...HURT('Another spear: two dice of LIFE POINTS', 2, 'the second spear'), ch('Kersplattt! (Oh, no!)', ['Back to 62', 62], ['(Gulp!) Another try at the double doors, at 32', 32]));
def(12, note('Three secret doors: tunnels south-west and south-east, and a corridor east.'), ch('Three ways.', ['The south-west tunnel, to 53', 53], ['The south-east tunnel, to 33', 33], ['The corridor east, to 18', 18]));
def(53, ch('A one-way door into a north-south passage: daylight south, a lever in the dead end north.', ['Pull the lever, at 44', 44], ['South, to the daylight, at 8', 8]));
def(8, note('Back outside, by the first entrance.'), ENT('Grott\u2019s Tomb.', [], false));
def(33, note('A one-way door into a chamber open to the south, double doors north.'), ch('The open chamber.', ['Another entrance: the first, at 7', 7], ['The second, at 17', 17], ['The fourth, at 51', 51], ['Retrace your steps, to 47', 47], ['Open the double doors with a flourish, at 80', 80]));
def(18, ch('The corridor east, then south, to impressive double doors.', ['Open them, at 25', 25], ['Return to 62', 62]));
def(25, note('A large chamber sloping outwards to the south; the doors behind you will not open again.'), to(16));
def(16, note('Back outside, by the fourth entrance.'), ENT('Grott\u2019s Tomb.', [], false));
def(22, note('Sealed double doors, and a parchment from Grott the Hoddle: these doors are sealed for your safety.'), ch('The sealed doors.', ['Another entrance: the first, at 7', 7], ['The second, at 17', 17], ['The fourth, at 51', 51], ['Retrace your steps, to 47', 47], ['Cut the rope with EJ and open the doors with a flourish, at 80', 80]));
def(80, lp(-20, 'the spear through the bellybutton'), note('\u2018I did warn you. Signed, Grott the Hoddle.\u2019'), ch('Out of this disastrous chamber.', ['The first entrance, at 7', 7], ['The second, at 17', 17], ['The fourth, at 51', 51], ['Retrace your steps, to 47', 47]));
def(51, ch('A single door with a gargoyle-head knocker.', ['Knock, at 11', 11], ['Try the handle, at 30', 30]));
def(11, note('\u2018Come in,\u2019 says the gargoyle head.'), ch('What a funny knocker!', ['Try the handle, at 30', 30], ['The first entrance, at 7', 7], ['The second, at 17', 17], ['The third, at 22', 22], ['Back to 47', 47]));
const DOORS30 = q => ch(q, ['The left-hand door, at 5', 5], ['The right-hand door, at 10', 10], ['Both doors at once, at 15', 15], ['Leave: the first entrance, at 7', 7], ['The second, at 17', 17], ['The third, at 22', 22], ['Retrace your steps to 47', 47]);
def(30, note('A large empty chamber, the walls sloping inwards to brass-bound double doors in the north wall.'), DOORS30('The double doors.'));
def(5, ...HURT('A pit! Two dice of LIFE POINTS', 2, 'the pit'), ch('Out of the pit, and the door has not opened.', ['The right-hand door, at 10', 10], ['Both doors at once, at 15', 15], ['Leave: the first entrance, at 7', 7], ['The second, at 17', 17], ['The third, at 22', 22], ['Retrace your steps to 47', 47]));
def(10, lp(-10, 'a Firefinger bolt on the door'), ch('The door stays shut.', ['The left-hand door, at 5', 5], ['Both doors at once, at 15', 15], ['Leave: the first entrance, at 7', 7], ['The second, at 17', 17], ['The third, at 22', 22], ['Retrace your steps to 47', 47]));
def(15, die('The roof falls in.'));

/* the hexagonal chamber's doors: the gallery */
def(32, note('The spring trap has run out of spears; the doors close behind you for ever. A long gallery: seven portraits, oil paintings of graveyards, a dark archway north. In the south-east corner, an old sack with half a bottle of Healing Potion (three doses).'), once('pot32', count('pot', 3)), GALLERY());
def(58, note('A long gallery: seven portraits on the right-hand wall, graveyards on the left, a dark archway north.'), GALLERY());
def(21, note('The portraits are Grott the Hoddle\u2019s ancestors: Fangthane the Terrible, Goodie Scratch, Boris Droopdongle, the Reverend Lancelot Bong, Langered Stopes the Third, Doomdark Moonshine, and Howling Aaron O\u2019Shaughnessey.'), to(32));
def(27, note('Graveyard scenes, with rhyming couplets: the grave of Scrat who ate his horse.'), to(32));
def(38, note('Behind the portrait of Doomdark Moonshine: a narrow corridor east.'), ch('The secret corridor.', ['Follow it, to 43', 43], ['Pick another option at 32', 32]));
def(50, note('A section of the left-hand wall slides back: a corridor west.'), ch('The corridor west.', ['Westward ho, to 67', 67], ['The portraits, at 21', 21], ['The graveyard scenes, at 27', 27], ['Search the right-hand wall, at 38', 38], ['The dark archway, at 69', 69]));
def(67, note('Due west for some distance.'), to(23));
def(69, note('The archway is dark even with your lantern held to it.'), ch('Walk through?', ['Walk through, at 48', 48], ['The portraits, at 21', 21], ['The graveyard scenes, at 27', 27], ['Search the right-hand wall, at 38', 38], ['Search the left-hand wall, at 50', 50]));
def(82, die('The archway, from this side: your atoms pull apart.'));
def(23, ch('A blue metal-lined room: a corridor west, a door in the east wall.', ['The western corridor, to 58', 58], ['The east door, at 43', 43], ['Search for secret doors, at 72', 72]));
def(72, note('A secret door in the middle of the south wall: a corridor south to a closed door.'), ch('The corridor south.', ['Open the door, at 46', 46], ['Back to 23', 23]));
def(46, note('The door is one-way and slams behind you: a corridor east-west.'), ch('The corridor.', ['West, to the door at 52', 52], ['East, then south, to the door at 25', 25]));
def(43, ch('An east-west corridor: stone steps down to the east, a door west.', ['Down the steps, to 28', 28], ['The western door, at 23', 23]));
def(28, note('A smell of rot, and gas!'), roll('The gas: 7 or more', 2, [[2, 6, [die('The gas gets you.')]], [7, 12, [ch('You stagger on.', ['Up to 43', 43], ['East along the corridor to the door, at 66', 66])]]]));
def(66, lp(-15, 'the gas in your lungs'), ch('Your troubles aren\u2019t over yet.', ['Up to 43', 43], ['Through the door, at 49', 49]));
def(49, note('A 10\u2019 \u00d7 10\u2019 chamber, a door east, an open grave in the floor, and two screaming green mummies.'),
  fight([1, 2].map(i => ({n:`Screaming Green Mummy ${i}`, lp:25, hit:5, id:'mummy' + i, scream:true})), {note:'25 LIFE POINTS each, hit on 5, dice damage only; a 12 from either is the dreaded scream, and you are dead.', win:37}));
def(37, once('salve37', count('salve', 5)), note('A jar of Healing Salve: five applications of 5 LIFE POINTS.'), ch('Onward.', ['Back past the gas, at 28', 28], ['Through the east door, sword in hand, to 29', 29]));
def(29, fight([1, 2].map(i => ({n:`zombie ${i}`, lp:25, hit:6, dmg:2, id:'zombie' + i, rot:true})), {note:'25 LIFE POINTS each, hit on 6, +2. A 12 from a zombie infects you with galloping rot: 3 LIFE POINTS every round and every section until you take a swig of Healing Potion (not during a fight).', win:34}));
def(34, note('A scrap of parchment: a Last Will on one side, doggerel on the other about a false trail.'), ch('Onward.', ['Retrace your steps past the gas, at 28', 28], ['Through the south door, sword in hand, to 41', 41]));
def(41, fight([1, 2].map(i => ({n:`vampire ${i}`, lp:22, hit:5, dmg:3, id:'vamp41_' + i, selfBite:true})), {note:'22 LIFE POINTS each, hit on 5, +3. A 12 from either makes you a vampire for a round: you bite yourself for 5 instead of attacking.', win:35}));
def(35, once('pot35', count('pot', 6)), once('skey', item('silver key')), note('A full bottle of bright red Healing Potion (six doses), and a silver key. The east door turns out to be unlocked.'), ch('Onward.', ['Retrace your steps past the gas, at 28', 28], ['Through the south door, sword in hand, to 55', 55]));
def(55, note('A large chamber of giant budgie perches: GROTT\u2019S TREASURE ROOM, KEEP OUT. And a dragon roosting on a perch.'),
  fight([{n:'dragon', lp:45, hit:4, dmg:3, id:'dragon55', fire10:true}], {note:'45 LIFE POINTS, strikes on 4, +3; a throw of 10 or more is fire, for +10.', win:39}));
def(39, flag('dragonskin'), note('You may skin the dragon for a dragonskin jacket (-5 on damage against you) in future adventures: tailoring takes too long for this one. The door north is locked.'),
  iff('has:silver key', [ch('The locked door.', ['The silver key, at 42', 42], ['Retrace your steps past the gas, at 28', 28], ['Throw P.L.O.P. on the lock', [{t:'cast', k:'plop', q:'Throw P.L.O.P. on the lock', y:[note('The lock clicks open.'), to(64)], n:[note('The lock holds.')], no:[]}, to(39)], ['spl:plop', 'rul:rPlop=a']])],
    [ch('The locked door.', ['Retrace your steps past the gas, at 28', 28], ['Throw P.L.O.P. on the lock', [{t:'cast', k:'plop', q:'Throw P.L.O.P. on the lock', y:[note('The lock clicks open.'), to(64)], n:[note('The lock holds.')], no:[]}, to(39)], ['spl:plop', 'rul:rPlop=a']])]));
def(42, note('The silver key turns (the other way).'), to(64));
def(64, note('A chamber stacked with treasure, and a solid gold wheelbarrow. Roll two dice ten times for its value in millions, plus 500,000 for the barrow.'), fn('haul'), ch('A half-hidden door west, a tunnel outside.', ['Trundle your wheelbarrow to Merlin, at 45', 45]));
def(45, note('Merlin bites a gold piece: chocolate, wrapped in foil! Jelly babies painted silver! Sugar crystals! Grott the Hoddle pulled the wool over your eyes. A silent thunderclap sends you back.'), fn('fakeLoot'), to(36));

/* 48: beyond the dark archway */
def(48, ch('A gloomy corridor north to a three-way fork.', ['North-west, to 54', 54], ['North-east, to 63', 63], ['North, to 73', 73], ['Back through the dark archway, at 82', 82]));
def(73, note('Bravely forward into a pit.'), ...HURT('The fall: one die', 1, 'the fall'), ...HURT('The spikes: two dice', 2, 'the spikes'), ...HURT('The poison on the spikes: two dice', 2, 'the poison'), note('Beyond the pit the corridor is a dead end.'), to(48));
def(54, note('A 30\u2019 \u00d7 30\u2019 chamber: doors west, east (northern end), and two in the south wall; a mound of black powder in the middle.'), ch('The square chamber.', ['Examine the mound, at 70', 70], ['The west door, to 57', 57], ['The east door, at 61', 61], ['The eastern south door, to 48', 48], ['The western south door, to 75', 75]));
def(70, note('Powdered insect corpses, millions of them.'), ch('The mound.', ['Search it, at 79', 79], ['The west door, to 57', 57], ['The east door, at 61', 61], ['The eastern south door, to 48', 48], ['The western south door, to 75', 75]));
def(79, die('A giant flypaper.'));
def(57, note('A corridor west to a second door.'), to(23));
def(61, ...HURT('A dummy door and a spear trap: two double dice rolls', 4, 'the spear'), to(54));
def(59, ch('A damp north-south corridor.', ['The chamber, at 76', 76], ['The door south, to 54', 54]));
def(76, note('A chamber full of water, a doorway directly opposite.'), ch('Swim?', ['Retrace your steps, to 59', 59], ['Swim for it', [fn('swim76')]]));
def(81, note('Round in circles, back where you started.'), fn('swim76'));
def(92, die('Glug ... glug ... glug.'));
def(107, note('Underwater steps to the door north: swollen and jammed solid.'), ch('The jammed door.', ['Try swimming back', [SWIM(107, 59)]], ['Break it down: two dice, then two higher', [roll('Your first throw: two dice', 2, [], {k:'dr1', luck:false}), roll('Your second throw: higher, and the door crashes back', 2, [], {k:'dr2', luck:false}), fn('higher', {a:'dr1', b:'dr2', y:'89', n:'107x'})]]));
def('107x', note('Too exhausted to move the door: you must try swimming back.'), SWIM(107, 59));
def(89, note('A huge colonnaded temple in eerie blue light: murals of worshippers and a fish-headed deity with a black rod; a gauze curtain at the north end, and a small closed wooden chest before it.'), iff('f:crabDead', [TEMPLE(false)], [TEMPLE(true)]));
def(114, note('In the murals, Fishbonce\u2019s rod sends a tidal wave over a terrified worshipper.'), to(89));
def(133, note('Gold, silver, seashells and pearls: 1,500 gold pieces of loot, and a crab guarding it.'), ch('The crab.', ['Tackle the crab, at 111', 111], ['Draw back the curtain, at 99', 99], ['A closer look at the murals, at 114', 114], ['Try swimming back', [SWIM(89, 59)]]));
def(111, fight([{n:'Crab', lp:33, hit:5, dmg:1, arm:4, id:'crab', crabP:true}], {note:'33 LIFE POINTS, nips on 5, +1, and its shell takes 4 off your damage. A 10 or more poisons you: 3 LIFE POINTS a round, and after the fight 3 a section, until you are dead or take three doses of Healing Potion.', win:[flag('crabDead'), gold(1500, 'the crab\u2019s hoard'), TEMPLE(false)]}));
def(99, iff('lk:fishface', [note('Behind the curtain: the slime that was Fishface.'), to(125)], []), note('Behind the curtain: the fish-headed creature, raising its black rod. A wave of blue-black light.'), roll('Hurl yourself aside: one die', 1, [[1, 3, [to(108)]], [4, 6, [to(118)]]]));
def(108, die('The wave of light drowns you.'));
def(118, note('\u2018This means war, Fishface!\u2019'), fight([{n:'Fishface', lp:50, hit:5, id:'fishface', rod9:true}], {note:'50 LIFE POINTS, strikes on 5 for dice damage only; but a 9 or more in the first three rounds is the rod, and drowns you outright.', win:125}));
def(125, once('rod', item('black rod')), note('Fishface melts into slime. The black rod: on 9 or more in the first three rounds of a fight, it drowns a human or humanoid enemy outright. Behind the curtain an altar: a coral statuette, FIN SQUANDRAGO, GOD OF COD, worth some 500 gold pieces.'),
  ch('The statuette.', ['Take it, at 135', 135, '!f:got_statuette'], ['Try swimming back', [SWIM(125, 59)]]));
def(135, lp(-15, 'the curse of the statuette'), once('statuette', item('coral statuette of Fin Squandrago'), gold(500, 'the statuette')), flag('gills'), note('Gills on your neck and a fin on your back: you cannot drown for the rest of this adventure.'), to(59));
def(94, note('A flash of magical lightning: a granite demon climbs off its pedestal.'), fight([{n:'granite demon', lp:35, hit:4, dmg:4, arm:3, id:'gdemon'}], {note:'35 LIFE POINTS, strikes on 4, +4; granite takes 3 off any damage you score.', win:104}));
def(104, note('Under where the statue stood: a trapdoor, and narrow steps down.'), ch('The trapdoor.', ['Descend the steps, to 120', 120], ['Back through the secret door to the Fish Temple: draw back the curtain, at 99', 99], ['A closer look at the murals, at 114', 114], ['Examine the chest, at 133', 133, '!f:crabDead'], ['Try swimming back', [SWIM(104, 59)]]));
def(120, note('A damp corridor due south; a broken door east into a looted storeroom.'), ch('The storeroom.', ['Search it, at 110', 110], ['Continue along the corridor, to 134', 134]));
def(110, note('Nothing but broken rubbish.'), to(134));
def(134, note('Blue-green mould spreads over the eastern wall; another looted storeroom west.'), ch('The mould corridor.', ['Search the storeroom, at 146', 146], ['Taste the mould, at 158', 158], ['Continue south, to 167', 167]));
def(146, note('Nothing but broken rubbish.'), to(167));
def(158, once('penicillin', flag('penicillin'), roll('The intelligent penicillin: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the intelligent penicillin', luck:false})), note('From now on it restores two dice of LIFE POINTS at the end of every fight (not for falls, traps or other silliness).'), ch('Onward.', ['Search the junk room, at 146', 146], ['Continue south, to 167', 167]));
def(167, note('Another looted storeroom west.'), ch('The storeroom.', ['Search it, at 175', 175], ['Continue south, to 186', 186]));
def(175, once('ssword', item('silver sword')), note('A neat silver sword, tarnished. EJ is jealous.'), to(186));
def(186, note('Steps up to a trapdoor, which slams shut and vanishes behind you.'), to(48));

/* the lizards, the crawlspace and the gem */
def(63, note('Far along the north-east corridor, then east to a door: a lizard nearly four feet high at the shoulder.'), ch('The giant lizard.', ['Retrace your steps to 48', 48], ['Keep on the way you\u2019re going', [fight([{n:'giant lizard', lp:35, hit:6, dmg:2, id:'glizard', tongue:true, noHit:true}], {ghost:78, note:'35 LIFE POINTS, claws at +2 (no hit number is printed: see the ruling); its tongue on a throw of 3, 6, 9 or 12 holds you for a round.', win:78})]]));
def(78, note('The lizard\u2019s home, and four of his friends.'), fight([1, 2, 3, 4].map(i => ({n:`giant lizard ${i}`, lp:35, hit:6, dmg:2, id:'glizard' + i, tongue:true, noHit:true})), {ghost:84, note:'35 LIFE POINTS each, claws at +2; tongues on 3, 6, 9 or 12 hold you for a round.', win:84}));
def(84, note('Huge, bare, and full of giant lizard droppings; no doors but the one you came in by.'), ch('The lizard den.', ['Retrace your steps to 48', 48], ['Search the droppings, at 112', 112]));
def(112, once('pong', count('pong', 3)), note('You now smell so dreadful that in your next three fights your enemy takes 3 off any damage he scores.'), to(84));
def(96, note('A narrow crawlspace north, EJ going on about spiders: a dead end.'), to(84));
def(87, note('A secret block slides back: a diamond-shaped chamber, the north half behind tightly strung cables; on an altar beyond, a massive glittering gemstone.'), ch('The cables.', ['Squeeze through, at 103', 103], ['Cut through with EJ, at 130', 130], ['Return via the crawlspace to 84', 84]));
def(103, note('Stuck fast to the glued cables, and a giant spider walking along them.'), fight([{n:'giant spider', lp:55, hit:5, dmg:3, id:'spider', spider12:true}], {you:{hit:6, noWeapons:true, dmg:1}, note:'55 LIFE POINTS, tears +3 on 5. Stuck, you need 6 to hit and do only +1. A 12 from her paralyses you, and she eats your head.', win:124}));
def(130, note('EJ is stuck fast to the glued cables, and a giant spider walks along them.'), fight([{n:'giant spider', lp:55, hit:5, dmg:3, id:'spider', spider12:true}], {you:{hit:6, noWeapons:true}, note:'55 LIFE POINTS, tears +3 on 5. With EJ stuck you need 6 to hit, dice damage only. A 12 from her paralyses you, and she eats your head.', win:124}));
def(124, ch('The giant spider is dead; the gem is within reach. EJ wonders about curses.', ['Examine the altar and gem carefully, at 91', 91], ['Grab the gem and run, at 101', 101], ['Ignore it, and return via the crawlspace', 78]));
def(91, note('Moving pictures on the altar: an adventurer holding the gem, bitten by snakes and scorpions. And a poison needle in the cushion.'), ch('The gem.', ['Grab it and run, at 101', 101], ['Try to disarm the needle, at 98', 98], ['Ignore it, and return via the crawlspace', 78]));
def(101, fn('needle101'));
def(98, roll('The cunning of the needle\u2019s setter: two dice', 2, [], {k:'nd1', luck:false}), roll('Your own: two dice, higher disarms it', 2, [], {k:'nd2', luck:false}), fn('needle'));
def(116, note('Poisoned: 10 LIFE POINTS each time you enter a new section until you are dead or cured. Three doses of Healing Potion cure it, whatever the dice.'), fn('needlePoison'));
def(106, flag('immuneP'), flag('immuneF'), unflag('rot'), unflag('crabP'), unflag('needleP'), note('Mystical green energy: immune to poison (any in you is gone) and to magical fireballs for the rest of this adventure. Your skin is light green, with a Magnum-style moustache.'), to(84));

/* the Poetic Fiend and the corridors of 75 */
def(75, ch('An empty corridor south: two branch corridors west with a door between them, and a door east.', ['The door east, at 85', 85], ['The northern corridor west, to 100', 100], ['The southern corridor west, to 117', 117], ['The door between them, at 150', 150]));
def(100, ch('A short east-west corridor: a T-junction east, turning south to the west.', ['The north-south corridor, to 75', 75], ['The southern corridor west, to 88', 88]));
def(117, ch('An east-west corridor: west it turns north, east it joins a north-south corridor.', ['West, to 88', 88], ['The north-south corridor east, to 75', 75]));
def(88, ch('A north-south corridor turning east at both ends.', ['North, then east, to 100', 100], ['South, then east, to 117', 117]));
def(93, note('The secret passage west to a door.'), to(23));
def(150, note('Bats, thousands of them, and vampire bats among them.'), roll('How many vampire bats: two dice', 2, [], {k:'batN', luck:false}), fn('bats'));
def(85, note('A marble crypt, a coffin on a bier, and a pale fanged figure in an opera cloak: \u2018Is it a ghoul? ... It\u2019s the handsome and witty renowned Poetic Fiend.\u2019'), ch('If the rhyme hasn\u2019t killed you.', ['Converse with the Fiend, at 137', 137]));
def(137, note('Flattery works. The Fiend\u2019s ode: Grott became a Lych, alive and yet dead. Unless you can recite a four-line Death Ode when you meet him, none of your magic will work against him and you fight at -3 on any damage you score.'), ch('A Death Ode.', ['Compose it yourself, at 126', 126], ['Ask the Fiend to do it for you, at 132', 132]));
def(126, note('A Death Ode: a new poem, the first two lines rhyming together and the second two together. Write it down and keep it.'), {t:'poem', q:'Write your Death Ode', ode:true}, ...ODE('own'), to(75));
def(132, note('\u2018How much were you thinking of paying me?\u2019'), fn('fiendPay'));
def(128, die('The Fiend\u2019s fangs: \u2018I wouldn\u2019t offer that to the present Poet Laureate!\u2019'));
def(139, gold(-100, 'the Fiend\u2019s fee'), note('For 100 gold pieces, the first two lines: \u2018One should not coddle / Grott the Hoddle\u2019. Finish it yourself.'), {t:'poem', q:'Finish the Death Ode', ode:true}, ...ODE('half'), to(75));
def(155, gold(-500, 'the Fiend\u2019s fee'), note('For 500 gold pieces, the finest Death Ode the world has ever heard. Write it down and keep it.'), ...ODE('fiend'), to(75));
def(166, fn('fiendAll'), note('\u2018Poverty is no crime.\u2019 A Death Ode with the Fiend\u2019s compliments. Write it down and keep it.'), ...ODE('free'), to(75));

/* the secret way to the Statue Chamber */
def(122, note('A west-east passage glowing dim green and descending west. The east end is a door that leads, by a nasty trap, back towards 48; the west end, narrow steps down.'), ch('The green passage.', ['The door east, to 48', 48], ['Down the steps, to 90', 90]));
def(90, note('A granite chamber in eerie green light, and a life-size granite statue: GROTT THE HODDLE, with a keyhole beneath. Its recorded voice: insert the golden key and turn the statue north, south or west. Those who set foot within my tomb may never return the way they came.'),
  iff('has:golden key', [ch('The golden key.', ['Turn the statue north, to 95', 95], ['Turn the statue south, to 102', 102], ['Turn the statue west, to 113', 113], ['Back up the steps, by the passage and the pit, to 48', 48], ['Move the statue without the key, at 97', 97])],
    [ch('No golden key.', ['Back by the secret passage and the pit to 48, to search for it', 48], ['Move the statue without the key, at 97', 97])]));
def(97, die('The statue moves easily, and the ceiling caves in.'));
def(95, note('The northern wall slides back, then shut behind you.'), roll('Two dice', 2, [[2, 6, [to(115)]], [7, 12, [to(105)]]]));
def(105, iff('f:immuneF', [note('A giant fireball, 75 points: but you are immune to magical fireballs.'), to(115)], [lp(-75, 'the giant fireball'), to(115)]));
def(115, note('A fireball that splutters and fizzles out.'), FORK115);
def(102, note('The southern wall slides back, then shut behind you.'), roll('Two dice', 2, [[2, 6, [to(119)]], [7, 12, [to(109)]]]));
def(109, roll('How many Firefinger bolts: two dice (above 10 counts as one)', 2, [], {k:'bolts', luck:false}), fn('bolts109'), to(119));
def(119, note('A lightning bolt fizzles and drops with a limp plop.'), FORK119);
def(113, lp(-10, 'a P.A.D. dart on the end of your nose'), to(121));
def(121, note('No sign of whoever threw the dart.'), FORK121);

/* north: the coffins, the garlic store, the shaft */
def(123, note('Three coffins before three doors, and a rude voice: Find the Lady Vampire. Draculina lies in the coffin numbered with the first digit of her age, half that of her brother Dracula, who is twenty-five times double the age of their cousin Babyfang, who was one last birthday.'), ch('Choose wisely, Birdbrain!', ['The door behind coffin 1, at 140', 140], ['The door behind coffin 2, at 148', 148], ['The door behind coffin 3, at 154', 154]));
def(140, note('An empty coffin.'), to(129));
def(154, note('An empty coffin.'), to(129));
def(129, note('A brief, blinding flash.'), to(23));
def(148, note('\u2018Kissie-kissie!\u2019 Draculina.'), fight([{n:'Draculina', lp:40, hit:4, id:'draculina', drain3:true, hum:true, sex:'f'}], {note:'40 LIFE POINTS, hits on 4 (dice damage). Once she has hit you, you lose 3 more LIFE POINTS every round, whoever strikes.', win:141}));
def(141, note('A garlic store, strings of garlic like a bead curtain. No vampires: but a werewolf.'), fight([{n:'werewolf', lp:25, hit:6, dmg:3, id:'werewolf', silver2:true, noHit:true}], {note:'25 LIFE POINTS, fangs +3 (no hit number printed: 6); it takes 2 off any damage you score unless you fight with a silver sword.', win:151}));
def(151, note('The wolf becomes a squat, hairy thug of a man.'), fight([{n:'werewolf (as a man)', lp:25, hit:6, dmg:3, id:'wereman', silver2:true, noHit:true, hum:true, sex:'m'}], {note:'25 LIFE POINTS, fangs +3; takes 2 off your damage unless you fight with a silver sword.', win:163}));
def(163, once('garlic', item('Golden Garlic')), note('Among the fallen garlic: a golden replica of a garlic clove. And an exit door north.'), ch('Onward.', ['The north door, to 173', 173], ['Back to the fork: north-west, to 123', 123], ['North-east, to 131', 131]));
def(173, note('A metal-lined room, a lever: PULL. The floor is solid, the ceiling sound.'), ch('The lever.', ['Pull it, at 208', 208], ['Back to the fork: north-west, to 123', 123], ['North-east, to 131', 131]));
def(208, note('A flash of light; still a metal-lined room. Or is it?'), to(23));
def(131, note('North-east to an open circular shaft, up and down into darkness, sighing, with a whiff of ozone.'), ch('The shaft.', ['Leap in gaily, at 142', 142], ['Climb down your rope, at 149', 149, 'has:Rope'], ['Backtrack to 115', 115]));
def(142, roll('Leaping into the shaft: 7 or more', 2, [[2, 6, [die('You drop like a stone.')]], [7, 12, [to(152)]]]));
def(152, note('Levitating up the shaft, to the top.'), lp(-10, 'your noddle on the top of the shaft'), to(164));
def(149, note('The rope doesn\u2019t reach the bottom.'), ch('Hanging in the shaft.', ['Let go and jump, at 162', 162], ['Climb back up and backtrack to 115', 115]));
def(162, die('No water at the bottom: your bones crunch.'));
def(164, note('Blinding sunlight, beside a winding road.'), ch('Out of the shaft.', ['Take the road, to 36', 36], ['Leap back into the shaft and throw P.I.L.', [{t:'cast', k:'pil', q:'Throw P.I.L. as you leap', y:[to(174)], n:[to(180)], no:[to(164)]}], 'spl:pil'], ['Leap in without a spell, at 180', 180]));
def(180, die('You fall, screaming, all the way down.'));
def(174, note('Light as a feather to the bottom: only bones. Up again on the rest of the spell.'), ch('Levitating.', ['On to the top, and the road to 36', 36], ['Step out at your level: north-west, to 123', 123], ['North-east, to 131', 131]));

/* south: the slab, the troll, the cube; the vampires and the red door */
def(138, note('A slab of red sandstone set across the corridor floor.'), ch('The slab.', ['Jump across it, at 147', 147], ['Walk on it, at 159', 159]));
def(147, lp(-15, 'the tilting flagstone beyond the slab'), to(161));
def(159, lp(-10, 'the pit under the pivoting slab'), ch('In the pit.', ['The trapdoor in the bottom of the pit, at 170', 170], ['Climb out and go on, to 161', 161]));
def(170, roll('Your STRENGTH: one die', 1, [], {k:'str1', luck:false}), roll('How tightly the trapdoor is jammed: one die', 1, [], {k:'str2', luck:false}), fn('higher', {a:'str2', b:'str1', y:'179', n:'161', tie:'n'}));
def(179, note('The trapdoor ripped off its hinges: a second pit ten feet below, a casket with a glowing pearl, and rats.'), ch('The pearl.', ['Drop in, at 191', 191], ['Lasso the casket with your rope, at 201', 201, 'has:Rope']));
def(201, roll('Lassoing: 5 or 6', 1, [[1, 4, [to(191)]], [5, 6, [to(203)]]]));
def(191, note('The rats flee.'), roll('Your leap: two dice, under 6 unharmed', 2, [[2, 5, [note('Unharmed.')]], [6, 12, [fn('lossDouble')]]], {k:'leap', luck:false}), to(203));
def(203, once('pearl', item('glowing pearl'), count('pearl', 2), fn('fullLP')), note('The pearl restores all your missing LIFE POINTS, and will do it twice more (from your Quest Journal).'), to(161));
def(161, note('A low chamber, a Troll on a metal-bound chest, cleaning its nails with a crystal dagger.'), ch('The Troll.', ['Fight it, at 172', 172], ['Backtrack to the fork', [FORK119]]));
def(172, fight([{n:'Troll', lp:12, hit:6, id:'troll', crystal:true}], {note:'12 LIFE POINTS and no damage bonus; but one successful strike with the crystal dagger kills you outright.', win:183}));
def(183, once('trollgems', gold(2347, 'the Troll\u2019s gems'), item('crystal knife')), note('2,347 gold pieces in small gems, and the crystal knife: use it instead of EJ and you need 6 to strike, but one strike kills; it shatters on impact.'), to(195));
def(195, note('A large chamber, no exits, a huge crystalline cube inscribed 90 on its southern face, and a swarm of crystal bees that spell HALT!'), ch('The crystal cube.', ['Go closer, past the bees, at 223', 223], ['Retrace your steps to the fork', [FORK119]]));
def(211, once('beekit', item('Crystal Bee Training System')), note('A cupboard-like chamber: a tiny chair, a tiny whip, and the instructions of the Crystal Bee Training System.'), to(195));
def(223, iff('has:Crystal Bee Training System', [note('Out come the tiny chair and whip: the bees leave you alone.'), to(212)], [roll('How many bees attack: two dice, doubled', 2, [], {k:'bees', luck:false}), fn('bees'), to(212)]));
def(212, note('You tap the cube. Zap!'), note('The Statue Chamber.'), STATUE);
def(144, roll('Wandering vampires! How many: one die', 1, [], {k:'vampN', luck:false}), fn('vamps144'));
def(160, note('Vampire corpses everywhere, twitching. One staggers to its feet.'), ch('The undead Undead.', ['Run like mad, back to 90', 90], ['Face it, at 171', 171]));
def(171, once('ring', item('Vampire\u2019s Ring')), note('It crumbles to dust: a massive signet ring. Rubbed three times (one combat round) it turns you into a bat: foes need 7 to hit you for the rest of the fight, and you bite on 4 for +4 instead of using EJ.'), to(181));
def(181, note('South-east, the walls turning red, to a bright red door: GROTT\u2019S PRIVATE QUARTERS, KEEP OUT (IF YOU VALUE YOUR LIFE), and a line in code: QPNA RCTV QH VJKU PQVKEG KU VTWG.'), ch('The red door.', ['Try the door, at 192', 192], ['Backtrack to the fork', [FORK119]]));
def(192, note('No room at all: a red corridor, its highly polished floor tilting.'), roll('Scramble back to the door: 5 or 6', 1, [[1, 4, [to(220)]], [5, 6, [note('Back at the red door.'), FORK119]]]));
def(220, note('Down into the whirling pit, gripping a piece of red-painted stone; through the ceiling of a metal-lined chamber.'), item('piece of red-painted stone'), to(23));

/* west: the Punk Nerd and Fido; the Lounge Lizard */
def(156, note('An iron cage-door, Fido (a hairy octopus with poison fangs and spectacles), a box of seventeen levers, and an elderly Punk Nerd: \u2018Got your toll money ready?\u2019 A Hellfire Halfpenny in the slot raises the bars.'),
  ch('The toll.', ['Insert the Hellfire Halfpenny, at 169', 169, 'has:Hellfire Halfpenny'], ['Pull a few levers, at 184', 184], ['Test the bars, at 194', 194], ['Attack the Nerd, at 176', 176]));
def(184, lp(-10, 'a Firefinger bolt from a lever'), ch('\u2018Don\u2019t pull any more levers.\u2019', ['Pull more levers, at 196', 196], ['Test the bars, at 194', 194], ['Attack the Nerd, at 176', 176]));
def(196, lp(-200, 'a giant fireball from the machine'), die('Your crisped remains.'));
def(194, lp(-15, 'the electrified bars'), ch('Zzzzzzst!', ['Insert the Hellfire Halfpenny, at 169', 169, 'has:Hellfire Halfpenny'], ['Pull a few levers, at 184', 184], ['Attack the Nerd, at 176', 176]));
def(176, note('\u2018I surrender! Take all my money.\u2019'), ch('The Punk Nerd.', ['Take his money, at 187', 187], ['Insert the Hellfire Halfpenny, at 169', 169, 'has:Hellfire Halfpenny'], ['Pull a few levers, at 184', 184], ['Test the bars, at 194', 194]));
def(187, once('nerd', gold(5, 'the Nerd\u2019s old money'), item('silver threepenny bit')), note('Old money worth about 5 gold pieces, and a magic silver threepenny bit: under no circumstances bite it.'), ch('The bars and the slot machine.', ['Insert Nerd money in the slot, at 198', 198], ['Pull a few levers, at 184', 184], ['Test the bars, at 194', 194], ['Bite the threepenny bit, at 205', 205, 'has:silver threepenny bit']));
def(198, note('It won\u2019t fit.'), ch('No luck.', ['Pull a few levers, at 184', 184], ['Test the bars, at 194', 194], ['Bite the threepenny bit, at 205', 205, 'has:silver threepenny bit']));
def(205, drop('silver threepenny bit'), note('A silent flash, and swirling smoke.'), to(23));
def(169, drop('Hellfire Halfpenny'), note('The bars slide up; the Nerd makes himself scarce.'), fight([{n:'Fido', lp:30, hit:4, dmg:1, id:'fido', twice:true}], {note:'30 LIFE POINTS, strikes on 4, +1, and with all those arms two attacks for every one of yours.', win:178}));
def(178, note('North-west to a mirror-lined gallery. Grott\u2019s whisper. A stone block seals the entrance. In thirty seconds one of three mirrors will spew poison gas; only a P.I.N. on the right mirror, the most sinister of the three, will stop it.'),
  {t:'cast', k:'pin', q:'Throw P.I.N. at once', y:[ch('Which mirror?', ['The left-hand mirror, at 188', 188], ['The middle mirror, at 200', 200], ['The right-hand mirror, at 210', 210])], n:[die('The spell fails, and the gas comes.')], no:[note('You have no P.I.N. left to throw.'), die('The gas comes.')]});
def(200, die('Ssssssssssss!'));
def(210, die('Ssssssssssss!'));
def(188, note('The P.I.N. haloes the left-hand mirror; the other two shatter with a hiss of harmless gas. Doors behind both.'), ch('Two doors.', ['Behind the middle mirror, at 199', 199], ['Behind the right-hand mirror, at 207', 207]));
def(199, note('The very edge of a bottomless pit.'), roll('Catch your balance: 6 or more', 2, [[2, 5, [die('Over the edge.')]], [6, 12, [to(207)]]]));
def(207, once('medallion', item('pewter medallion')), note('An empty spear trap, a secret door behind it, a metal-lined room, a lever with a pewter medallion (six-pointed star) hanging from it. You take the medallion and pull the lever: the room glows.'), to(23));
def(165, note('South-west, then west: a Lounge Lizard in morning suit and bowler hat. \u2018Halt! None pass without surrendering the Vampire\u2019s Ring.\u2019'), ch('The Lounge Lizard.', ['Hand over the Vampire\u2019s Ring, at 182', 182, 'has:Vampire\u2019s Ring'], ['Back to 90', 90], ['Back to the fork and north-west, to 156', 156], ['Splatter him, at 189', 189]));
def(182, drop('Vampire\u2019s Ring'), note('He crunches the ring to powder: two silver pillars with arcing lightning round the corner react with Vampire Ring magic.'), ch('The pillars.', ['Walk between them, at 193', 193], ['Back to 90', 90], ['Back to the fork and north-west, to 156', 156]));
def(189, fight([{n:'Lounge Lizard', lp:40, hit:4, dmg:3, id:'loungelizard'}], {note:'40 LIFE POINTS, bites on 4, +3.', win:202}));
def(202, note('Twin pillars, arcs of lightning blocking the passage.'), ch('The pillars.', ['Step between them, at 216', 216], ['Back to 90', 90]));
def(216, die('The pillars zap you.'));
def(193, fn('fullLP'), note('The pillars restore every missing LIFE POINT. A heavy metal door, no lock or handle, an indentation with a six-pointed star.'), ch('The metal door.', ['Place the pewter medallion, at 213', 213, 'has:pewter medallion'], ['Back to the Statue Chamber', [STATUE]]));
def(213, note('A terribly familiar metal-lined chamber.'), ch('Step in?', ['Step in, at 217', 217], ['Back to the Statue Chamber', [STATUE]]));
def(217, note('Not 23: a far wider, colder corridor north, dead-ended behind you; steps down to a platform with a tiny wooden door, and a golden-skinned vampire seven feet tall rising from an ebony coffin.'),
  ch('The Golden Vampire.', ['The Golden Garlic, at 214', 214, 'has:Golden Garlic'], ['Face him, at 218', 218, '!has:Golden Garlic'], ['Die of a sudden heart attack', [die('A sudden heart attack.')]]));
def(214, flag('gvamp'), fn('gvampJoin'), note('Hypnotised: \u2018Your wish is my command, Oh Mighty One!\u2019 The Golden Vampire (50 LIFE POINTS, fangs on 4, +3, a 12 rips out the jugular of anything that moves) will fight for you.'), to(219));
def(218, fight([{n:'Golden Vampire', lp:50, hit:4, dmg:3, id:'gvampire', jugular:true}], {first:'you', note:'50 LIFE/DEATH POINTS, fangs on 4, +3; a 12 rips out your jugular. You take the first strike.', win:219}));
def(219, note('An antechamber with a skull in the corner; the little door jams behind you. The skull rises into the air.'), fight([{n:'ghastly skull', lp:18, hit:2, flat:10, id:'skull'}], {fr:false, note:'18 LIFE POINTS; a Firefinger bolt from an eye socket every time it strikes: Firefingers always hit, for 10.', win:221}));
def(221, note('The skull was animated by a magical scroll; on its back, a cryptic message in code (the picture in section 221), and: The wise adventurer will decode brackets first. The jammed door now opens easily.'),
  secret('If you have decoded the scroll, turn to the section it gives', 204, [note('Back to the Statue Chamber.'), STATUE]));

/* Grott the Hoddle */
def(204, note('The whole west wall slides back: a vast treasure room, and a jewelled golden casket. And Grott the Hoddle, a thousand years undead, with two pet Flying Wyrms.'), fn('odeCheck'),
  fight([1, 2].map(i => ({n:`Flying Wyrm ${i}`, lp:15, hit:6, dmg:2, id:'fwyrm' + i})), {fr:false, you:{hit:7}, note:'15 LIFE POINTS each, strike on 6, +2; you need 7 or more to hit them, even with EJ.', win:[fight([{n:'Grott the Hoddle', lp:25, hit:5, dmg:3, id:'grott1', grott:true, hum:true, sex:'m'}], {fr:false, grott:true, note:'25 LIFE POINTS, hits on 5, +3 with his dirty fingernails, and every spell of the first and second Spell Books (see the ruling).', win:222})]}));
def(222, note('Grott resurrects himself as you step towards the hoard.'), fight([{n:'Grott the Hoddle', lp:25, hit:5, dmg:3, id:'grott2', grott:true, hum:true, sex:'m'}], {fr:false, grott:true, note:'Another 25 LIFE POINTS, with his fighting and spells as before.', win:209}));
def(209, note('He\u2019s getting up again! His spell power seems to have run out.'), fight([{n:'Grott the Hoddle', lp:25, hit:5, dmg:3, id:'grott3', grott:true, noSpells:true, hum:true, sex:'m'}], {fr:false, grott:true, note:'Another 25 LIFE POINTS; no spells now.', win:224}));
def(224, note('This time Grott stays knackered. A tunnel north marked SECRET EXIT, platinum wheelbarrows, and in the jewel chest a gold and diamond heart.'), note('PIP TRIUMPHANT: read it in your book.'), fn('score'), end('win', 'The Heart of Avalon is safe.'));

/* the Dreamtime (pages 188 to 190): only when you decide to SLEEP */
def('d2', lp(-1, 'undue excitement'), gold(100, 'the Lost Treasure of Llandudno'), note('The Lost Treasure of Llandudno.'), WAKE);
def('d3', note('Sinking to the molten centre of the earth.'), roll('One die: under 4 and you come out in China', 1, [[1, 3, [note('You wake in China, no worse for wear.')]], [4, 6, [die('Stuck in the centre of the earth.')]]], {luck:false}), WAKE);
def('d4', note('Unknown fruit in a lush jungle.'), roll('How many fruit: one die', 1, [], {k:'fruit', luck:false}), fn('fruit'), WAKE);
def('d5', note('An enraged Rubik Cube in an octagon.'), fight([{n:'Rubik Cube', lp:25, hit:5, dmg:2}], {fr:false, you:{hit:6, noWeapons:true}, note:'25 LIFE POINTS, hits on 5, +2. Without EJ you hit on 6, dice damage only.', win:WAKE}));
def('d6', note('Feet on backwards, running into a manticore\u2019s mouth.'), ...HURT('Two dice, doubled', 2, 'the manticore', 2), WAKE);
def('d7', note('The Mystery of the Mystic Banana: your money falls out.'), fn('halfGold'), WAKE);
def('d8', note('A faulty wand\u2019s counter resonance.'), roll('Two dice: above 6 adds, 6 or less takes away', 2, [], {k:'wand8', luck:false}), fn('wand8'), WAKE);
def('d9', flag('ropeSick'), note('Fifty feet of rope, eaten for a bet: 1 LIFE POINT a new section until you take a Healing Potion.'), WAKE);
def('d10', flag('holo'), note('A holographic image of you: in your next combat your opponent misses every second strike.'), WAKE);
def('d11', note('A glittering gem in a maze.'), fn('maze11'));
def('d12', note('You dream you are dreaming.'), roll('The Dreamtime: two dice', 2, [[2, 12, [fn('dreamGo')]]], {luck:false}));

/* death: Section 14 */
def(14, fn('dead14'));

/* the secret passages from the lizard den */
def(127, note('Due south to a blank wall, and three buttons in the west wall: red, green and amber. IT IS DANGEROUS TO PRESS THE WRONG BUTTON. That which traditionally denotes peril denotes peril. That which traditionally denotes safety denotes peril.'), ch('The buttons.', ['Press the red button, at 136', 136], ['Push the amber button, at 145', 145], ['Push the green button, at 157', 157], ['Zip back along the secret passage, to 78', 78]));
def(136, die('Zizzst!'));
def(157, die('Boom!'));
def(145, note('A section of the wall slides back: a one-way door.'), to(23));
def(143, ch('An east-west corridor: a secret door at the western end, a natural cave entrance east.', ['West through the secret door, to 78', 78], ['East, to the cave, at 153', 153]));
def(153, note('A vast natural cavern, a ruddy glow from a pit at the eastern end, and a notice in a crevice: Go back (one), Bold Adventurer!'), ch('The cavern.', ['Continue towards the pit, at 168', 168], ['Backtrack, to 78', 78]));
def(168, note('Something crawling out of the pit: a Demon.'), fight([{n:'Demon', lp:30, hit:5, dmg:3, arm:2, id:'demon168'}], {note:'30 LIFE POINTS, strikes on 5, +3; its leathery skin takes 2 off your damage.', win:[ch('The pit.', ['Peer down the pit, at 177', 177], ['Ignore it and backtrack, to 78', 78])]}));
def(177, note('More demons, bathing in a lava flow and gambling with Hellfire Halfpennies.'), roll('How many demons are down the pit: two dice', 2, [], {k:'demN', luck:false}), ch('Think a bit.', ['Jump across the pit, at 185', 185], ['Back off and retrace your steps, to 78', 78], ['Chuck the corpse down, at 190', 190]));
def(190, once('halfpenny', item('Hellfire Halfpenny')), note('A Hellfire Halfpenny flipped up at your nose: you grab it.'), ch('Next.', ['Jump across the pit, at 185', 185], ['Back off and retrace your steps, to 78', 78]));
def(185, note('You step back, limber up, and run.'), roll('The jump: two dice, 6 or more', 2, [[2, 5, [to(197)]], [6, 12, [to(206)]]], {luck:false}));
def(197, die('Splat! Splash! Fizzle!'));
def(206, note('A superb jump! A narrow fissure in the rock beyond.'), to(215));
def(215, note('Through the fissure, rocks blocking it behind you, into bright sunlight, and back to the cliff face with the four entrances.'), ENT('Grott\u2019s Tomb.', [], false));

/* ---------- helpers ---------- */
const hasC = (c, n) => (c.inv || []).includes(n);
const F_ = c => (c.sf = c.sf || {});
const num = v => +v || 0;
const dropC = (c, n) => { const i = (c.inv || []).indexOf(n); if(i >= 0) c.inv.splice(i, 1); };
const ask = (f, A_) => { f.asks = f.asks || []; if(f.ask) f.asks.push(A_); else f.ask = A_; };
const nextAsk = f => { if(!f.ask && f.asks && f.asks.length) f.ask = f.asks.shift(); };
const liveF = f => f.list.filter(x => !x.dead && x.lp > (x.koAt != null ? x.koAt : 5));
const tgtOf = f => { const L_ = liveF(f); return L_.find(y => y.i === f.tgt) || L_[0]; };
const allyList = f => f.allies || (f.allies = []);
const fighting = a => a.lp > 0;
const pickTank = (c, f, H) => { f.tank = H.test(c, 'rul:rAlly=b') ? null : (allyList(f).find(fighting) || null); };
const joinNow = (f, k) => { const i = f.queue.indexOf('you'); f.queue.splice(i >= 0 ? i + 1 : f.queue.length, 0, 'ally:' + k); };
const lastSum = f => f && f.atkD ? f.atkD.reduce((a, b) => a + b, 0) : 0;
const capOf = (c, H) => H.cap(c);
const PACK = ['Axe', 'Knife', 'Blanket', 'Lantern', 'Bandages', 'Rope', 'Cooking utensils', 'Sacks (6)', 'Container of oil', 'Saw', 'Climbing spikes', 'Tent', 'Change of clothes', 'Tinderbox', 'Change of boots', 'Waterbag', 'Food rations'];
/* the SECRET DOORS table (pages 186 and 187): what a successful search finds, by section */
const SD = {'54':[['North wall', '59']], '73':[['West wall (the table gives 122 (0))', '122']], '84':[['North wall', '96'], ['South wall', '127'], ['East wall', '143']], '88':[['West wall', '93']], '89':[['East wall', '94']], '96':[['North wall', '87']], '195':[['West wall', '211']]};
const POISONS = [['rot', 'galloping rot (3 a section, a swig of Healing Potion cures it)'], ['crabP', 'the Crab\u2019s poison (3 a section, three doses of Healing Potion cure it)'], ['needleP', 'the needle\u2019s poison (10 a section, three doses of Healing Potion cure it)'], ['lizP', 'the lizard men\u2019s poison'], ['ropeSick', 'fifty feet of rope inside you (1 a section, a Healing Potion cures it)']];
/* Section 14: deaths for the DEATHOMETER (page 185) */
const RATING = n => n <= 0 ? 'Adventurer Lord' : n <= 5 ? 'Adventurer Knight' : n <= 10 ? 'Master Adventurer' : n <= 15 ? 'Senior Adventurer' : n <= 20 ? 'Adventurer Novice' : 'Bungling Nincompoop';

const FN = {
  lossK(c, st, H){ H.chgLP(c, -num(c.sf[st.k]) * (st.mult || 1), {why:st.why}); return num(c.lp) <= 0 ? [die()] : []; },
  lossDouble(c, st, H){ const v = num(c.g.lastRoll); H.chgLP(c, -2 * v, {why:'the drop into the pit'}); return num(c.lp) <= 0 ? [die()] : []; },
  fullLP(c, st, H){ const n = capOf(c, H) - num(c.lp); if(n > 0) H.chgLP(c, n, {why:'every LIFE POINT restored'}); return []; },
  halfGold(c, st, H){ const b = num(c.gold), n = Math.floor(b / 2); c.gold = b - n; H.say(c, `You lose ${n} Gold Pieces (${c.gold} left).`); return []; },
  /* two throws, the second must be higher: a, b keys; y if higher, n if not (a tie throws again) */
  higher(c, st, H){ const a = num(c.sf[st.a]), b = num(c.sf[st.b]);
    if(a === b && st.tie === 'n'){ H.say(c, `${a} each: not higher.`); return [to(st.n)]; }
    if(a === b){ H.say(c, `${a} each: throw again.`); return [roll('Throw again: the first', st.a.startsWith('str') ? 1 : 2, [], {k:st.a, luck:false}), roll('And again: the second', st.a.startsWith('str') ? 1 : 2, [], {k:st.b, luck:false}), fn('higher', st)]; }
    if(b > a){ H.say(c, `${b} beats ${a}.`); return [to(st.y)]; } H.say(c, `${b} against ${a}: not enough.`); return [to(st.n)]; },
  /* swimming across or back: 2-4 back where you were, 5-8 you drown at 92, 9-12 you make it */
  swim(c, st, H){ return [roll('Swim: two dice. 2 to 4 and you are back where you were, 5 to 8 and you go to 92, 9 to 12 and you make it', 2, [[2, 4, [note('Round in circles: right back where you were.'), to(st.here)]], [5, 8, [fn('drown', {to:st.to})]], [9, 12, [note(st.to === '59' ? 'You get back safely, and retrace your steps.' : 'Across!'), to(st.to)]]], {luck:false})]; },
  swim76(c, st, H){ return [roll('Swim for it: two dice. 2 to 4 at 81, 5 to 8 at 92, 9 to 12 at 107', 2, [[2, 4, [to(81)]], [5, 8, [fn('drown', {to:'107'})]], [9, 12, [to(107)]]], {luck:false})]; },
  drown(c, st, H){ if(F_(c).gills){ H.say(c, 'You cannot drown: your gills see you across.'); return [to(st.to)]; } return [to(92)]; },
  needle101(c, st, H){ if(F_(c).immuneP) return [note('A poison needle, but you are immune to poison.'), to(106)]; if(F_(c).pip){ delete F_(c).pip; return [note('A poison needle: but your P.I.P. spell makes you immune to it.'), to(106)]; } return [die('The poison needle.')]; },
  needle(c, st, H){ const a = num(c.sf.nd1), b = num(c.sf.nd2);
    if(a === b){ H.say(c, `${a} each: throw again.`); return [roll('The needle-setter\u2019s cunning again: two dice', 2, [], {k:'nd1', luck:false}), roll('Your own again: two dice', 2, [], {k:'nd2', luck:false}), fn('needle')]; }
    if(b > a){ H.say(c, `${b} beats ${a}: the trap is disarmed.`); return [to(106)]; } H.say(c, `${b} against ${a}.`); return [to(116)]; },
  needlePoison(c, st, H){ const s = F_(c); if(s.pip){ delete s.pip; return [note('Your P.I.P. spell makes you immune to the needle’s poison.'), to(106)]; } s.needleP = 1;
    const o = [['Go on and take the gem, at 106', [to(106)]]];
    if(num(c.pot) >= 3) o.unshift(['Take three doses of Healing Potion now (no loss), then the gem at 106', [fn('needleCure'), to(106)]]);
    return [{t:'choose', q:'The poison: 10 LIFE POINTS each time you enter a new section.', o}]; },
  needleCure(c, st, H){ c.pot = num(c.pot) - 3; delete F_(c).needleP; H.say(c, `Three doses of Healing Potion: the poison is gone (${c.pot} left).`); return []; },
  lizmen(c, st, H){ const n = 1 + num(c.sf.lizN); return [fight(Array.from({length:n}, (_, i) => ({n:`lizard man ${i + 1}`, lp:15, hit:6, dmg:3, lizP:true})), {note:`${n} lizard men, 15 LIFE POINTS each, strike on 6, +3. A double 6 from any poisons you: 3 LIFE POINTS more every round the fight goes on.`, win:[note('Bruised and bleeding, you stagger back.'), to(47)]})]; },
  bats(c, st, H){ const n = Math.max(1, num(c.sf.batN)); return [fight(Array.from({length:n}, (_, i) => ({n:`vampire bat ${i + 1}`, lp:5, hit:4, drainBat:true})), {note:`${n} vampire bats, 5 LIFE POINTS each, strike on 4. A bat that has struck you drains 3 LIFE POINTS every round, whatever the dice, until you kill it.`, win:[note('You beat them off.'), to(75)]})]; },
  vamps144(c, st, H){ const n = Math.max(1, num(c.sf.vampN));
    if(hasC(c, 'Golden Garlic')) return [note(`${n} wandering ${n === 1 ? 'vampire' : 'vampires'}: they flee from your Golden Garlic as if from the plague.`), to(160)];
    return [fight(Array.from({length:n}, (_, i) => ({n:`wandering vampire ${i + 1}`, lp:20, hit:5, dmg:2, para12:true})), {note:`${n} wandering ${n === 1 ? 'vampire' : 'vampires'}, 20 LIFE POINTS each, fangs on 5, +2. A 12 paralyses you for three combat rounds.`, win:160})]; },
  bolts109(c, st, H){ let v = num(c.sf.bolts); if(v > 10) v = 1; H.say(c, `${v} ${v === 1 ? 'bolt' : 'bolts'}: ${v * 10} LIFE POINTS.`); H.chgLP(c, -10 * v, {why:'the Firefinger bolts'}); return num(c.lp) <= 0 ? [die('The lightning.')] : []; },
  bees(c, st, H){ const n = 2 * num(c.sf.bees); H.say(c, `${n} bees sting you once each.`); H.chgLP(c, -2 * n, {why:'the crystal bees'}); return num(c.lp) <= 0 ? [die('Stung to death.')] : []; },
  haul(c, st, H){ return [roll('Your haul: two dice ten times (tap ten throws)', 2, [], {k:'h1', luck:false}), ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => roll(`Throw ${i} of ten`, 2, [], {k:'h' + i, luck:false})), fn('haulSum')]; },
  haulSum(c, st, H){ let t = 0; for(let i = 1; i <= 10; i++) t += num(c.sf['h' + i]); const v = t * 1000000 + 500000; F_(c).haul = v; H.say(c, `Your haul: ${t} million, plus 500,000 for the wheelbarrow: ${v.toLocaleString('en-US')} gold pieces.`); return []; },
  fakeLoot(c, st, H){ H.say(c, 'The haul is worthless: chocolate, jelly babies and sugar.'); delete F_(c).haul; return []; },
  fiendPay(c, st, H){ const g = num(c.gold), o = [];
    if(g >= 10) o.push(['Offer him 10 gold pieces, at 128', [to(128)]]);
    if(g >= 100) o.push(['Offer him 100 gold pieces, at 139', [to(139)]]);
    if(g >= 500) o.push(['Offer him 500 gold pieces, at 155', [to(155)]]);
    o.push([g ? `Offer everything you have (${g} gold pieces), at 166` : 'You genuinely have no money: 166', [to(166)]]);
    return [{t:'choose', q:`What will you offer the Fiend? You have ${g} gold pieces.`, o}]; },
  fiendAll(c, st, H){ const g = num(c.gold); if(g){ c.gold = 0; H.say(c, `You hand over all ${g} gold pieces.`); } return []; },
  odeCheck(c, st, H){ const s = F_(c);
    if(s.ode){ s.odeRead = 1; return [note('You read your Death Ode aloud before any spells or combat: Grott\u2019s magic protection is gone.')]; }
    if(H.test(c, 'rul:r137=b')) return [];
    return [note('You have no Death Ode: none of your magic will work against Grott, and you fight him at -3 on any damage you score.')]; },
  gvampJoin(c, st, H){ c.gv = 50; return []; },
  score(c, st, H){ const d = num(c.deaths); H.say(c, `DEATHOMETER: ${d} ${d === 1 ? 'death' : 'deaths'}. Adventure Score ${1000 - d}: ${RATING(d)}.`); return []; },
  wand8(c, st, H){ const v = num(c.sf.wand8); if(v > 6){ const n = Math.min(v, Math.max(0, capOf(c, H) - num(c.lp))); H.chgLP(c, n, {why:'the faulty wand'}); H.say(c, `${v}: the wand adds.`); return []; }
    H.chgLP(c, -v, {why:'the faulty wand'}); return num(c.lp) <= 0 ? [die('The faulty wand.')] : []; },
  fruit(c, st, H){ const n = Math.max(1, num(c.sf.fruit)); return Array.from({length:n}, (_, i) => roll(`Fruit ${i + 1} of ${n}: two dice of LIFE POINTS back`, 2, [], {heal:true, why:'the jungle fruit', luck:false})); },
  maze11(c, st, H){ return [roll('The gem in the maze: two dice. 2 to 4 again, 5 to 8 and the maze takes you, 9 to 12 all your LIFE POINTS back', 2, [[2, 4, [to('d11')]], [5, 8, [die('Lost in the maze.')]], [9, 12, [fn('fullLP'), ...WAKE]]], {luck:false})]; },
  /* the Dreamtime */
  dreamGo(c, st, H){ return [to('d' + c.g.lastRoll)]; },
  dreamBack(c, st, H){ if(!c.sf.sleptAt) return [to('47')]; const back = c.sf.sleptAt, q = c.sf.dreamQ; delete c.sf.sleptAt; delete c.sf.dreamQ; H.say(c, 'You wake.'); c.g.sec = back; c.g.q = q || []; return []; },
  /* a search for a secret door (the rule on the inside cover, and the table on pages 186 and 187) */
  search(c, st, H){ const s = F_(c), id = c.g.sec; s.searched = s.searched || {}; s.searched[id] = 1; const v = num(c.g.lastRoll);
    if(v < 4){ H.say(c, `${v}: you find nothing. You may search here again only after leaving and coming back.`); return []; }
    const D = (SD[id] || []).filter(([w, to_]) => !(id === '84' && to_ === '143' && H.test(c, 'rul:r143=b')));
    if(!D.length){ H.say(c, `${v}: you searched well, but the table says NSD: there is no secret door here.`); return []; }
    return [{t:'choose', q:`${v}: you find ${D.length > 1 ? `${D.length} secret doors` : 'a secret door'}.`, o:D.map(([w, to_]) => [`${w}: the secret door, to ${to_}`, [to(to_)]]).concat([['Leave it, and carry on here', []]])}]; },
  /* Section 14 */
  dead14(c, st, H){ c.deaths = num(c.deaths) + 1; const back = F_(c).diedAt || c.g.prev;
    const o = [];
    if(back && back !== '14' && back !== 'start') o.push([`Re-roll your LIFE POINTS and return to the section you just left (${/^d/.test(back) ? 'the Dreamtime' : back})`, [fn('restart', {to:/^d/.test(back) ? (F_(c).sleptAt || '47') : back})]]);
    o.push(['Re-roll your LIFE POINTS and start again from the beginning (1)', [fn('restart', {to:'1', fresh:true})]]);
    return [note(`DEATHOMETER: box ${c.deaths} blocked in.`), {t:'choose', q:'Knackered yet again. Re-roll your LIFE POINTS, then choose.', o}]; },
  restart(c, st, H){ H.rollLP(c); const s = F_(c), fresh = st.fresh || H.test(c, 'rul:r14=b'), keep = {};
    for(const k of ['rul', 'ode', 'odeown', 'odehalf', 'odefiend', 'odefree']) if(s[k] != null) keep[k] = s[k];
    if(!fresh) for(const k of Object.keys(s)) if(!['diedAt', 'sleptAt', 'dreamQ', 'rot', 'crabP', 'needleP', 'needleSkip', 'lizP', 'ropeSick', 'holo'].includes(k)) keep[k] = s[k];
    if(fresh){ c.inv = ['Excalibur Junior'].concat(c.jacket ? ['Dragonskin jacket'] : []).concat(PACK); H.kit(c, book, true); c.inv = c.inv.concat(c.jacket ? ['Dragonskin jacket'] : []).concat(PACK); c.pearl = 0; c.pong = 0; c.gv = 0; }
    c.sf = keep; c.sf.wpn = 'ej';
    H.say(c, `New LIFE POINTS: ${c.lp} (best of ${c.lpTries.join(', ')}).${fresh ? ' A repeat journey: what you found is lost, and enemies you killed are back with half their LIFE POINTS.' : ' You keep what you carried.'}`);
    if(fresh) delete c.sf.lifeKilled;
    return [to(st.to)]; }
};

FN.jacket = (c, st, H) => { c.jacket = 1; return []; };
const hpot = c => num(c.pot);
const FA = {
  gv(c, st, f, H){ if(allyList(f).some(a => a.k === 'gv')) return; allyList(f).push({k:'gv', n:'the Golden Vampire', lp:num(c.gv), hit:4, dmg:3, jug:true}); joinNow(f, 'gv'); pickTank(c, f, H); f.last = 'You order the Golden Vampire to fight for you.'; H.say(c, f.last); },
  ring(c, st, f, H){ f.bat = 1; st.you = {hit:4, noWeapons:true, dmg:4}; for(const x of f.list) x.hit = Math.max(num(x.hit), 7); f.last = 'You rub the Vampire\u2019s Ring three times: you are a bat. Your foes need 7 to hit you for the rest of the fight, and you bite on 4 for +4.'; return 'turn'; },
  rod(c, st, f, H){ ask(f, {k:'rod', q:'The black rod: two dice, 9 or more drowns your foe', n:2, hint:'Only against a human or humanoid foe, in the first three combat rounds'}); }
};
const SA = {
  search(c, H){ return [roll('Search for a secret door: one die, 4 or more', 1, [[1, 6, [fn('search')]]], {luck:false})]; },
  pearl(c, H){ c.pearl = num(c.pearl) - 1; H.say(c, `The glowing pearl (${c.pearl} ${c.pearl === 1 ? 'use' : 'uses'} left).`); return [fn('fullLP')]; }
};
const POISON_ROUND = (c, f, H) => { const s = F_(c), w = [];
  if(s.rot) w.push([3, 'galloping rot']); if(s.crabP) w.push([3, 'the Crab\u2019s poison']); if(f.lizPoison) w.push([3, 'the lizard men\u2019s poison']);
  if(f.drain) w.push([3, 'Draculina\u2019s drain']);
  for(const x of f.list) if(x.bit && !x.dead && x.lp > 0) w.push([3, `${x.n} drains you`]);
  for(const [n, why] of w){ H.chgLP(c, -n, {why}); H.say(c, `${why}: ${n} LIFE POINTS.`); } };

const book = {id:'gq:7', sys:'gq', title:'Tomb of Nightmares', series:'GrailQuest', start:'start', death:'14', S, fn:FN, FA, SA, firstDefault:'roll2', repeatHalf:true, lifeDead:true, noPotInFight:true, salveLP:5,
  startLine:'Merlin has a little job for you: collecting a debt.',
  kit0:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0}, kit:{inv:['Excalibur Junior'], ff:0, fb:0, pot:0, salve:0},
  newNote:'Excalibur Junior is with you. Merlin packs your gear at 3, with Pip\u2019s Combined Spell Book.',
  weapons:{'silver sword':0, 'crystal knife':0}, secretDoors:SD,
  poemHint:'A Death Ode: a new poem of four lines, the first two rhyming together and the second two together. Keep it to read to Grott.',
  secTitle(id){ return id === '107x' ? 'Section 107' : id === 'win' ? 'Pip Triumphant' : null; },
  ghostMsg(list){ return `${list.map(x => x.n).join(', ')}: already dead.`; },
  spells:[
    {k:'panic', n:'P.A.N.I.C.', cost:3, fight:true, d:'takes 4 more off every blow against you'},
    {k:'pow', n:'P.O.W.', cost:3, fight:true, d:'your next blow does 10 more'},
    {k:'pill', n:'P.I.L.L.', cost:3, fight:true, d:'your foe misses three turns, laughing'},
    {k:'pad', n:'P.A.D.', cost:3, fight:true, d:'a dart for 10 damage'},
    {k:'pir', n:'Pi R Squared', cost:3, fight:true, d:'two strikes each turn for the rest of the fight'},
    {k:'pip', n:'P.I.P.', cost:3, out:true, d:'immune to the next poison'},
    {k:'pin', n:'P.I.N.', cost:3, d:'neutralizes one spell on an object'},
    {k:'ffs', n:'the Firefinger spell', cost:3, fight:true, out:true, once:true, d:'ten Lightning Bolts of 10'},
    {k:'fbs', n:'the Fireball spell', cost:3, fight:true, out:true, once:true, d:'two Fireballs of 75'},
    {k:'plop', n:'P.L.O.P.', cost:3, need:6, d:'picks one lock a section, on 6 or more'},
    {k:'pid', n:'P.I.D.', cost:3, out:true, d:'shrinks you to six inches until the next section'},
    {k:'pals', n:'P.A.L.S.', cost:3, fight:true, veg:true, d:'an attacking vegetable turns friendly'},
    {k:'pil', n:'P.I.L.', cost:3, d:'levitation (indoors you bang your head: half your LIFE POINTS)'},
    {k:'pops', n:'P.O.P.S.', cost:3, fight:true, ej:true, d:'doubles Excalibur Junior\u2019s next damage, halves the one after'}],
  test(c, t){ let m;
    if((m = t.match(/^spl:(\w+)$/))) return ((c.spl || {})[m[1]] || 0) > 0;
    if((m = t.match(/^lk:(\w+)$/))) return !!((c.sf || {}).lifeKilled || {})[m[1]]; },
  onEnter(c, id, H){ const s = F_(c), out = []; s.searched = {};
    if(id === '14' || /^d\d/.test(id) || id === 'start') return out;
    if(s.rot) out.push(lp(-3, 'galloping rot'));
    if(s.crabP) out.push(lp(-3, 'the Crab\u2019s poison'));
    if(s.needleP) out.push(lp(-10, 'the needle\u2019s poison'));
    if(s.ropeSick) out.push(lp(-1, 'the rope inside you'));
    return out; },
  potAlways(c){ const s = F_(c); return !!(s.rot || s.crabP || s.needleP || s.ropeSick); },
  onPotion(c, H){ const s = F_(c);
    if(s.rot){ delete s.rot; H.say(c, 'The galloping rot is cured.'); }
    if(s.ropeSick){ delete s.ropeSick; H.say(c, 'The rope sickness is cured.'); }
    if(s.crabP){ s.crabDose = num(s.crabDose) + 1; if(s.crabDose >= 3){ delete s.crabP; delete s.crabDose; H.say(c, 'Three doses: the Crab\u2019s poison is cured.'); } else H.say(c, `The Crab\u2019s poison: ${3 - s.crabDose} more ${3 - s.crabDose === 1 ? 'dose' : 'doses'} to cure it.`); }
    if(s.needleP){ s.needleDose = num(s.needleDose) + 1; if(s.needleDose >= 3){ delete s.needleP; delete s.needleDose; H.say(c, 'Three doses: the needle\u2019s poison is cured.'); } else H.say(c, `The needle\u2019s poison: ${3 - s.needleDose} more ${3 - s.needleDose === 1 ? 'dose' : 'doses'} to cure it.`); } },
  fightStart(c, st, f, H){ const s = F_(c), dream = /^d\d/.test(c.g.sec);
    if(!dream && num(c.pong) > 0){ c.pong--; f.pong = 1; H.say(c, `You smell dreadful: this enemy takes 3 off any damage it scores (${c.pong} more ${c.pong === 1 ? 'fight' : 'fights'}).`); }
    if(!dream && s.holo){ delete s.holo; f.holo = 1; H.say(c, 'Your holographic image: your opponent misses every second strike.'); }
    if(st.grott){ f.grott = 1; if(!s.odeRead && !H.test(c, 'rul:r137=b')){ f.noOde = 1; st.you = Object.assign({}, st.you || {}, {noMagic:true}); }
      if(!H.test(c, 'rul:rGrott=b') && f.list.some(x => x.grott && !x.noSpells)) f.gSpells = 1; } },
  roundAdj(c, st, f, q, H){
    if(f.rnd > 0) POISON_ROUND(c, f, H);
    if(num(f.para) > 0){ f.para--; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.say(c, 'Paralysed: you cannot strike this round.'); } }
    else if(f.held){ f.held = 0; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.say(c, 'The tongue holds you immobile: you miss this round.'); } }
    else if(f.selfBite){ f.selfBite = 0; const i = q.indexOf('you'); if(i >= 0){ q.splice(i, 1); H.chgLP(c, -5, {why:'biting yourself in the throat'}); H.say(c, 'A vampire for a round: you bite yourself in the throat (5 LIFE POINTS) instead of attacking.'); } }
    for(const x of f.list) if(x.twice && !x.dead && x.lp > 5){ const i = q.indexOf('foe:' + x.i); if(i >= 0) q.splice(i, 0, 'foe:' + x.i); }
    for(const a of allyList(f)) if(fighting(a)){ const i = q.lastIndexOf('you'); q.splice(i >= 0 ? i + 1 : q.length, 0, 'ally:' + a.k); }
    if(!q.length) q.push('you'); },
  foeAdd(c, st, x, f, H, d){ const tot = d ? d.reduce((a, b) => a + b, 0) : 0; f.lastTot = tot;
    if(x.tongue && [3, 6, 9, 12].includes(tot)) f.held = 1;
    if(f.holo){ x.holoN = num(x.holoN) + 1; if(x.holoN % 2 === 0){ f.holoMiss = 1; return -100; } }
    return 0; },
  foeHit(c, st, x, tot, H){ const f = c.g.fight, t = f.lastTot;
    if(x.scream && t === 12){ c.lp = 0; return 'a 12: the dreaded scream mangles your brains.'; }
    if(x.spider12 && t === 12){ c.lp = 0; return 'a 12: the paralysing poison, and she eats your head off.'; }
    if(x.jugular && t === 12){ c.lp = 0; return 'a 12: he rips out your jugular.'; }
    if(x.rod9 && t >= 9 && num(f.rnd) <= 3){ c.lp = 0; return `a ${t} in the first three rounds: the black rod drowns you.`; }
    if(x.crystal){ c.lp = 0; return 'one strike with the crystal dagger: you are killed outright.'; }
    if(x.selfBite && t === 12){ f.selfBite = 1; return 'a 12: you become a vampire yourself for a round.'; }
    if(x.rot && t === 12 && !F_(c).immuneP){ if(F_(c).pip){ delete F_(c).pip; H.say(c, 'Your P.I.P. spell keeps the galloping rot out.'); } else { F_(c).rot = 1; H.say(c, 'A 12: galloping rot! 3 LIFE POINTS every round and every section until a swig of Healing Potion.'); } }
    if(x.crabP && t >= 10 && !F_(c).immuneP && !F_(c).crabP){ if(F_(c).pip){ delete F_(c).pip; H.say(c, 'Your P.I.P. spell keeps the Crab\u2019s poison out.'); } else { F_(c).crabP = 1; H.say(c, 'The Crab poisons you: 3 LIFE POINTS every round, and 3 every section after the fight, until three doses of Healing Potion.'); } }
    if(x.lizP && t === 12 && !F_(c).immuneP && !f.lizPoison){ if(F_(c).pip){ delete F_(c).pip; H.say(c, 'Your P.I.P. spell keeps the poison out.'); } else { f.lizPoison = 1; H.say(c, 'A double 6: poisoned! 3 LIFE POINTS more every round the fight goes on.'); } }
    if(x.para12 && t === 12){ f.para = 3; H.say(c, 'A 12: paralysed for three combat rounds.'); }
    if(x.drain3) f.drain = 1;
    if(x.drainBat && !x.bit){ x.bit = 1; H.chgLP(c, -3, {why:x.n}); return 'it fastens on and drains 3 LIFE POINTS, and will drain 3 every round until you kill it.'; }
    if(x.drainBat) return 'it is already draining you.';
    return null; },
  foeDmg(c, st, x, dm, H){ const f = c.g.fight; let d = dm;
    if(x.fire10 && f.lastTot >= 10){ d += 10; H.say(c, 'Fire! +10.'); }
    if(f.gSpells && x.grott && !x.noSpells && !f.gPowUsed){ f.gPowUsed = 1; d += 10; H.say(c, 'Grott\u2019s P.O.W.: +10.'); }
    if(f.pong) d -= 3;
    return Math.max(0, d); },
  myDmg(c, st, x, dm, raw, H){ const f = c.g.fight; let d = dm; const notes = [];
    const W = (c.sf || {}).wpn;
    if(W === 'crystal knife' && hasC(c, 'crystal knife')){ d = x.lp; dropC(c, 'crystal knife'); c.sf.wpn = 'ej'; notes.push('The crystal knife kills outright, and shatters.'); return {dm:d, note:notes.join(' ')}; }
    if(x.silver2 && W !== 'silver sword'){ d = Math.max(0, d - 2); notes.push('It absorbs 2.'); }
    if(x.grott && f.noOde){ d = Math.max(0, d - 3); notes.push('No Death Ode: -3.'); }
    if(x.grott && f.gSpells && !x.noSpells){ d = Math.max(0, d - 4); notes.push('Grott\u2019s P.A.N.I.C. takes 4.'); }
    return {dm:d, note:notes.join(' ')}; },
  afterStrike(c, st, f, who, H){ const g = allyList(f).find(a => a.k === 'gv'); if(g){ c.gv = Math.max(0, g.lp); if(!fighting(g) && f.tank === g) pickTank(c, f, H); } },
  tankGone(c, f, H){ const g = allyList(f).find(a => a.k === 'gv'); if(g) c.gv = Math.max(0, g.lp); pickTank(c, f, H); },
  afterWin(c, st, f, H){ const g = allyList(f).find(a => a.k === 'gv'); if(g) c.gv = Math.max(0, g.lp);
    if(F_(c).penicillin && !/^d\d/.test(c.g.sec)) return [roll('The intelligent penicillin: two dice of LIFE POINTS back', 2, [], {heal:true, why:'the intelligent penicillin', luck:false})]; return []; },
  fightActs(c, st, f, H){ const o = [], dream = /^d\d/.test(c.g.sec);
    if(!dream && num(c.gv) > 0 && !allyList(f).some(a => a.k === 'gv')) o.push([`Order the Golden Vampire to fight for you (${c.gv} LIFE/DEATH POINTS)`, 'gv']);
    if(!dream && hasC(c, 'Vampire\u2019s Ring') && !f.bat) o.push(['Rub the Vampire\u2019s Ring three times (takes this round): become a bat', 'ring']);
    const x = tgtOf(f);
    if(!dream && hasC(c, 'black rod') && num(f.rnd) <= 3 && x && x.hum && !f.ask) o.push([`Use the black rod on ${x.n} (9 or more drowns a humanoid; first three rounds only)`, 'rod']);
    return o; },
  askRes(c, st, f, A_, v, d, H){ let r;
    if(A_.k === 'rod'){ const x = tgtOf(f); if(v >= 9 && x){ x.lp = 0; x.dead = true; H.say(c, `You roll ${v}: the black rod drowns ${x.n}.`); f.last = `The black rod drowns ${x.n}.`; r = liveF(f).length ? 'turn' : 'win'; } else { f.last = `You roll ${v}: the black rod does nothing.`; r = 'turn'; } }
    nextAsk(f); return r; },
  allyOf(c, f, t){ const k = String(t).slice(5); return allyList(f).find(a => a.k === k && fighting(a)) || null; },
  allyStrike(c, st, f, t, x, H){ const a = book.allyOf(c, f, t); if(!a) return; const d = H.roll(2), v = H.sum(d); H.rec(a.n, d, 6, 0, `${a.hit} or more hits`);
    if(v < a.hit){ f.last = `${a.n} rolls ${v}: a miss.`; return; }
    if(a.jug && v === 12){ x.lp = 0; x.dead = true; f.last = `${a.n} rolls 12: he rips out the jugular of ${x.n}.`; return; }
    let dm = Math.max(0, v - a.hit + num(a.dmg) - num(x.arm)); if(x.grott && f.gSpells && !x.noSpells) dm = Math.max(0, dm - 4);
    x.lp = Math.max(0, x.lp - dm); f.last = `${a.n} rolls ${v}: ${x.n} loses ${dm} (${x.lp} left).`; },
  sheetActs(c, fi, H){ const s = F_(c), o = [], sec = c.g && c.g.sec, idle = !fi && c.g && c.g.q[0] && ['choose', 'goto'].includes(c.g.q[0].t);
    if(idle && sec && !/^d\d/.test(sec) && !['start', '1', '2', '3', '14'].includes(sec) && !(s.searched || {})[sec]) o.push(['Search for a secret door (one die: 4 or more)', 'search']);
    if(idle && num(c.pearl) > 0 && hasC(c, 'glowing pearl') && num(c.lp) < H.cap(c)) o.push([`Use the glowing pearl: all your LIFE POINTS back (${c.pearl} ${c.pearl === 1 ? 'use' : 'uses'} left)`, 'pearl']);
    return o; },
  sheetRows(c){ const s = F_(c), r = [];
    const P_ = POISONS.filter(([k]) => s[k]).map(p => p[1]); if(P_.length) r.push(['Poisoned', P_.join('; ')]);
    const M = [];
    if(s.immuneP) M.push('immune to poison'); if(s.immuneF) M.push('immune to fireballs'); if(s.gills) M.push('gills: you cannot drown'); if(s.penicillin) M.push('the intelligent penicillin: two dice back after every fight');
    if(num(c.pong) > 0) M.push(`the lizard smell: ${c.pong} more ${c.pong === 1 ? 'fight' : 'fights'}`); if(num(c.pearl) > 0 && hasC(c, 'glowing pearl')) M.push(`the glowing pearl: ${c.pearl} ${c.pearl === 1 ? 'use' : 'uses'}`);
    if(num(c.gv) > 0) M.push(`the Golden Vampire fights for you: ${c.gv} LIFE/DEATH POINTS`); if(s.ode) M.push('a Death Ode for Grott');
    if(M.length) r.push(['You', M.join('; ')]);
    r.push(['Deathometer', `${num(c.deaths)} ${num(c.deaths) === 1 ? 'death' : 'deaths'}: score ${1000 - num(c.deaths)}, ${RATING(num(c.deaths))}`]);
    r.push(['INVISIBILITY', 'Once, 15 LIFE POINTS, only in sections labelled for it: none is, in this book']);
    return r; },
  fnTargets(x){ const T = {swim76:['81', '92', '107'], drown:['92'], needle101:['106'], needle:['106', '116'], needlePoison:['106'], lizmen:['47'], bats:['75'], vamps144:['160'], fiendPay:['128', '139', '155', '166'], maze11:['d11'], dreamGo:['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10', 'd11', 'd12'], dead14:['1'], restart:['1'], search:Object.values(SD).flat().map(p => p[1]), crawlBack:['78']};
    if(x.f === 'higher') return [x.y, x.n]; if(x.f === 'swim') return [x.here, '92', x.to]; if(x.f === 'drown') return ['92', x.to];
    return T[x.f] || []; },
  rulings:[{k:'r14', q:'After a death, when you return to the section you just left, what stays as it was?', why:'Section 14 lets you return to the section you just left or start from the beginning; the rules card says enemies come back with half their LIFE POINTS on a repeat journey, and items are lost.', a:'All of it: what you carry, and the enemies you killed, stay as they were; only starting again from the beginning is a repeat journey', b:'Every death begins a repeat journey: your finds are lost and killed enemies come back with half their LIFE POINTS'},
    {k:'r137', q:'At 137 the Fiend says that without a Death Ode none of your magic works against Grott, and you fight him at -3. The section with Grott (204) never mentions it. Does it hold?', why:'137 states the rule; 204, 222 and 209 give Grott\u2019s numbers without it.', a:'Yes: without a Death Ode, no spells, Lightning Bolts or Fireballs against Grott, and -3 on your damage', b:'No: fight Grott as 204 prints him'},
    {k:'rGrott', q:'At 204 and 222 Grott \u2018has access to every spell in the first and second Spell Books\u2019, but no spell is named. How do they show in the fight?', why:'The book gives no numbers for Grott\u2019s spells.', a:'He throws P.A.N.I.C. (4 off every blow against him) and a P.O.W. (+10 on his first blow that lands), while his spell power lasts', b:'No effect: fight him with the numbers printed'},
    {k:'rPlop', q:'At 39 the door north is locked. Can P.L.O.P. pick it?', why:'39 offers only the silver key, but the Spell Book says P.L.O.P. picks one lock a section and any spell can be used in any section.', a:'Yes: on 6 or more the lock opens, as with the key (64)', b:'No: only the silver key opens it'},
    {k:'rAlly', q:'When the Golden Vampire fights for you, whom do your enemies strike?', why:'214 says he will fight for you, but not how enemies divide their blows.', a:'Him, while he lasts', b:'Only you'}],
  pdfPage(sec, np){ const k = String(sec); const n = PG[k] || PG[k.replace(/x$/, '')] || (/^d/.test(k) ? 94 : k === 'win' ? 88 : PG.start); return Math.min(np || 999, n); }
};
window.BOOKS.gq7 = book;
})();
