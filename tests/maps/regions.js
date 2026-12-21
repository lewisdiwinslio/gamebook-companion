const fs=require('fs');const F='/home/claude/gamebook/books/maps.js';const src=fs.readFileSync(F,'utf8');
const i=src.indexOf('window.BOOKMAPS = ');const head=src.slice(0,i);global.window={};eval(src);const B=window.BOOKMAPS;
const un=s=>s.replace(/&#x27;/g,"'").replace(/&amp;/g,'&');const esc=s=>s.replace(/&/g,'&amp;').replace(/'/g,'&#x27;');
/* region names from each book's own text; shown once you reach any place in them */
const REG={
 gl:[['Goblin Lake',['Marsh','The lake','Lake bottom','Current','Raft','Landing'],0,0]],
 gld:[['Goblin Lake',['Marsh','The lake','Lake bottom','Raft','Landing'],0,0]],
 cot:[['Gull',['City square','Hotel','Black Dragon Tavern','Old building','Madame Chayalla\'s','Archer\'s Guild','Dark alley','Marek the Master Rogue\'s house','Temple of the Blue Beetle','The orc house'],[1010,185]]],
 cotd:[['Gull',['City square','Hotel','Black Dragon Tavern','Old building','Madame Chayalla\'s','Archer\'s Guild','Dark alley','Marek the Master Rogue\'s house','Temple of the Blue Beetle','The orc house'],[1010,185]]],
 sor4:[['Low Xamen',['Three caves','She-Satyrs','Crevasse','The pass','Alcove'],0,0],['Mampang Fortress',['Fortress gate','Archway','Courtyard','Metal pole','Keep doors','Inner keep','Cloister','Torture-chamber','The captain','Chamber of Night'],0,0]],
 ff1:[['The underground river',['Ferry','Bridge','Raft','River bank','South bank','North bank','Boatman','Swimming','Pebbled bank'],0,0]],
 ff3:[['Darkwood Forest',['Vultures','The Barbarian','Gorge','Wild Hill Men','Stepping stones','Fox and hounds'],0,0]],
 ff5:[['Port Blacksand',['The market square','The jeweller','Madame Star','The derelict house','The two thieves','The Spotted Dog','The herbalist','The old boots'],0,0],['Zanbar Bone\'s tower',['The tower door','The marble hallway','First floor: the bedroom','Second floor: the Vampire','Third floor: the dark room'],[830,430]]],
};
let n=0;
for(const [k,L] of Object.entries(REG)){const R=B[k];R.items=R.items.filter(it=>!(it.k==='x'&&it.reg));
 const lab={};for(const it of R.items){if(it.k!=='l')continue;const m=it.m.match(/>([^<]*)<\/text>\s*$/);if(m)lab[un(m[1]).trim()]=it.s;}
 for(const [name,anch,dx,dy] of L){const s=[];const pts=[];for(const a of anch){if(!lab[a]){console.log('MISSING',k,a);continue;}for(const x of lab[a]){s.push(x);if(R.loc[x])pts.push(R.loc[x]);}}
  let cx=pts.reduce((a,p)=>a+p[0],0)/pts.length+(+dx||0), cy=pts.reduce((a,p)=>a+p[1],0)/pts.length+(+dy||0); if(Array.isArray(dx)){cx=dx[0];cy=dx[1];}
  R.items.push({k:'x',z:3,reg:1,s:[...new Set(s)],m:`<text x="${cx.toFixed(0)}" y="${cy.toFixed(0)}" text-anchor="middle" class="lm-region" style="font:italic 19px 'DejaVu Serif',Georgia,serif;fill:#4a3826;letter-spacing:5px;opacity:.9;stroke:#f1e6c9;stroke-width:4px;stroke-linejoin:round;paint-order:stroke">${esc(name.toUpperCase())}</text>`});n++;}}
fs.writeFileSync(F,head+'window.BOOKMAPS = '+JSON.stringify(B)+';\n');console.log('regions',n);
