/* a choice with a way on when none of its options fits */
const chn = (q, none, ...o) => Object.assign(ch(q, ...o), {none:A(none)});
const guard = g => flag('guard', g);
/* the bodyguard (75, 145) */
const GUARDS = () => ch('Choose your personal bodyguard.', ['Keep the monks of Kwon', 175], ['Make Force-Lady Gwyneth Captain of a bodyguard of shieldmaidens', 185], ['Choose Onikaba\'s Samurai, who came to your aid in Usurper!', 195, 'f:samurai']);
/* the Grandmaster of Shadows: your next move */
const GMC = () => gmNext(['The Forked Lightning Strike', 30], ['The Cobra Strike punch', 18], ['The Teeth of the Tiger throw', 6]);
/* the blue dragon over the Haven of Tor (198, 228) */
const DRAG = () => ch('The dragon rears back to snap at you with its great jaws.', ['A Leaping Tiger kick at the tip of its nose, with Inner Force', 348, IF1], ['Drive your spear into its gaping maw', 294], ['Hurl two Shuriken into its mouth', 330, 'shur>=2']);
/* the Devil-Beast bounds at you: a Shuriken if you will, then your attack (264, 276, 302) */
const DEVC = () => devNext(['The Forked Lightning Strike', 314], ['The Whirlpool throw', 324], ['The Tiger\'s Paw chop', 338]);
const DEVSH = () => iff(SHUR, [ch('It gathers itself to leap: you may hurl a Shuriken as it bounds towards you (its Defense is 7).', ['Hurl a Shuriken', [atk('shuriken', 'dev', DEVB, 7, 14, {label:'A Shuriken as it bounds at you', then:[DEVC()]})]], ['Do not throw', [DEVC()]])], [DEVC()]);
/* the Ninja with the Kusarigama: your next move (268, 352 and on) */
const KUSC = () => ch('The Ninja whirls the sickle end of his Kusarigama.', ['The Forked Lightning Strike kick', 268], ['The Teeth of the Tiger throw', 280]);
/* 328, 340: hold back the blade, an Attack Roll against Defense 7 (Inner Force adds 2) */
const KUSHOLD = () => ch('Make an Attack Roll to force the blade back: his Defense is 7.', ['Use Inner Force: +2 to the roll', [stat('ifc', -1, 'Inner Force'), atk('punch', 'kus', KUS, 7, 14, {label:'Drive him back, with Inner Force (+2)', add:2, addWhy:'Inner Force', noDmg:true, noIF:true, hit:352, miss:364})], IF1], ['Without Inner Force', [atk('punch', 'kus', KUS, 7, 14, {label:'Drive him back', noDmg:true, noIF:true, hit:352, miss:364})]]);
/* the eunuchs: your next move */
const EUC = (...not) => euNext(...[['The Leaping Tiger kick', 66], ['The Iron Fist punch', 50], ['The Dragon\'s Tail throw', 114]].filter(o => !not.includes(o[1])));
/* the Cyclops: your next move */
const CYCKP = () => cycNext(['The Leaping Tiger kick', 250], ['The Iron Fist punch', 262]);
