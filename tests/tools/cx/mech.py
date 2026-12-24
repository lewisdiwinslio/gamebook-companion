import re,sys
W=re.compile(r"[‘’'\"“”(]*[A-Za-z][a-z’']+[,.;:!?’'”\")]*|\d{1,3}[.,)?!]*\)?[.,;]?|[A-Z][,.]?|I|a")
KEY=re.compile(r"Honour|Shame|Endurance|Might|Protection|Favour|Disfavour|patron|Intelligence|Wound|Zeus|If you|if you|you have|You have|take|pick|lose|Lose|Add|Subtract|Roll|roll|die|dead|gain|gives you|hands you|torch|lamp|wool|string|thread|ring|amulet|arm|sword|axe|spear|shield|helmet|armour|weapon",re.I)
a,b=int(sys.argv[2]),int(sys.argv[3])
for l in open(sys.argv[1]):
    m=re.match(r'\[(\d+)\] (.*)',l); k=int(m.group(1))
    if not a<=k<=b: continue
    t=' '.join(x for x in m.group(2).split() if W.fullmatch(x))
    t=re.sub(r'\s+',' ',t)
    if len(t)<=600: print(f'[{k}] {t}'); continue
    sents=re.split(r'(?<=[.?!’])\s+',t)
    tail=t[-480:]; head=[s for s in sents if KEY.search(s) and s not in tail][:6]
    print(f'[{k}] '+(' | '.join(h[:220] for h in head)+' || ' if head else '... ')+tail)
