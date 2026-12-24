global.window={BOOKS:{}}; require('/home/claude/gamebook/books/fl1.js'); const b=window.BOOKS.fl1;
const T=JSON.parse(require('fs').readFileSync('/tmp/fl1/secs2.json')).S;
const chk=[[/(gain|go up)\s+(1|one)\s+Rank/i, '"rank"'],[/lose\s+(\d+)\s+Stamina|Lose\s+(\d+)\s+Stamina/i,'"ep"'],[/Titles and Honours|title\b/i,'"title"'],[/tick (in|the)|put a tick/i,'"tick"'],[/disease|poison/i,'ill|cure|poison'],[/Blessings box/i,'bless'],[/(\d+)\s+Shards/i,'gold']];
for(const [re,k] of chk){ const L=[]; for(let i=1;i<=680;i++){ if(re.test(T[i]) && !new RegExp(k).test(JSON.stringify(b.S[i].s))) L.push(i);} console.log(k, L.join(',')); }
