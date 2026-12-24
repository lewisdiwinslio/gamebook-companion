import re,sys
t=open('/tmp/wot5/all.txt').read()
parts=re.split(r'^### (\d+)\s*$',t,flags=re.M)
D={int(parts[i]):parts[i+1] for i in range(1,len(parts),2)}
a,b=int(sys.argv[1]),int(sys.argv[2])
KW=re.compile(r"turn|lose|gain|restor|heal|regain|shuriken|endurance|inner force|fate|modifier|defen[cs]e|damage|\bdie\b|dice|roll|skill|failed|death|dead|die\b|kill|you have|if you|take|pick|find|found|give|gives|hand|keep|carr|pocket|wear|potion|ring|gold|crystal|scroll|sword|dagger|elixir|herb|amulet|egg|item|tool|garotte|powder|needle|claws|block|subtract|add\b|double|halve|won|win|reward|learn|teach|taught|kwon|plague|poison|lost|steal|stolen|throw|punch|kick",re.I)
for k in range(a,b+1):
    s=re.sub(r'[|_~©°]',' ',D[k]); s=re.sub(r'\s+',' ',s).strip(); s=re.sub(r'(\w)- (\w)',r'\1\2',s)
    sents=re.split(r'(?<=[.!?])\s+',s)
    keep=[x for i,x in enumerate(sents) if KW.search(x) or i>=len(sents)-2]
    out=' '.join(keep)
    if len(out)>1500: out=out[:300]+" … "+out[-1150:]
    print(f'{k}: {out}')
