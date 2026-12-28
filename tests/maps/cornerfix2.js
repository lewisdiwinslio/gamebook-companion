// where an inset plan covers the compass rose or the scale bar, add a strip of paper at the foot of the map and set them there
const fs=require('fs');const D='/home/claude/gamebook/books/';const P1='window.BOOKMAPS = ', P2='window.BOOKMAPS = Object.assign(window.BOOKMAPS || {}, ';
const rd=(f,pre)=>{const t=fs.readFileSync(D+f,'utf8');const i=t.indexOf(pre);let body=t.slice(i+pre.length).trim();if(body.endsWith(';'))body=body.slice(0,-1);if(body.endsWith(')'))body=body.slice(0,-1);return {head:t.slice(0,i),M:JSON.parse(body)}};
const A1=rd('maps.js',P1),A2=rd('maps2.js',P2);const keys=process.argv.slice(2);const DY=150;
for(const k of keys){const A=A2.M[k]?A2:A1, R=A.M[k], W=R.W, H=R.H; const all=JSON.stringify(R);
 const rects=[];for(const m of all.matchAll(/<path d=\\"M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) L([\d.]+),([\d.]+) L([\d.]+),([\d.]+) Z\\" fill=\\"#f1e6c9\\" stroke=\\"#2c2117\\" stroke-width=\\"2.6\\"/g)){const xs=[m[1],m[3],m[5],m[7]].map(Number),ys=[m[2],m[4],m[6],m[8]].map(Number);rects.push([Math.min(...xs)-2,Math.min(...ys)-2,Math.max(...xs)+2,Math.max(...ys)+2])}
 const hit=b=>rects.some(r=>!(b[2]<r[0]||b[0]>r[2]||b[3]<r[1]||b[1]>r[3]));
 const top=R.base.top; const rm=top.match(/<g transform="translate\((-?[\d.]+),(-?[\d.]+)\)"><circle r="(\d+)"/); const sm=top.match(/<g transform="translate\((-?[\d.]+),(-?[\d.]+)\)"><rect x="0" y="0" width="22"/);
 const rb=rm&&(()=>{const r=+rm[3]/0.62,x=+rm[1],y=+rm[2];return [x-r,y-r-20,x+r,y+r]})(), sb=sm&&[+sm[1],+sm[2],+sm[1]+88,+sm[2]+22];
 if(!((rb&&hit(rb))||(sb&&hit(sb)))) continue;
 const nH=H+DY; let t=top;
 t=t.replace(`height="${H-12}"`,`height="${nH-12}"`).replace(`height="${H-24}"`,`height="${nH-24}"`).split(`M12,${H-12} `).join(`M12,${nH-12} `).split(`M${W-12},${H-12} `).join(`M${W-12},${nH-12} `);
 if(rm) t=t.replace(rm[0],`<g transform="translate(${rm[1]},${+rm[2]+DY})"><circle r="${rm[3]}"`); if(sm) t=t.replace(sm[0],`<g transform="translate(${sm[1]},${+sm[2]+DY})"><rect x="0" y="0" width="22"`);
 const bg0=R.base.bg; const bg=bg0.split(`height="${H}"`).join(`height="${nH}"`);
 R.base.top=t; R.base.bg=bg; R.H=nH; console.log(k, H,'->',nH, 'rose',!!(rb&&hit(rb)),'scale',!!(sb&&hit(sb)), 'bg rects', bg0.split(`height="${H}"`).length-1, 'frame ok', t.includes(`height="${nH-12}"`));}
fs.writeFileSync(D+'maps.js',A1.head+P1+JSON.stringify(A1.M)+';\n');fs.writeFileSync(D+'maps2.js',A2.head+P2+JSON.stringify(A2.M)+');\n');
