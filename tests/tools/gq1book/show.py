import json,re,sys
S=json.load(open('/tmp/gq1/secs.json'))
a,b=int(sys.argv[1]),int(sys.argv[2]); full=len(sys.argv)>3
for i in range(a,b+1):
    t=S[str(i)]
    if full or len(t)<900: print(f'[{i}] {t}\n'); continue
    sents=re.split(r'(?<=[.!?])\s+',t)
    keep=[s for s in sents if re.search(r'\d|LIFE|roll|dice|die\b|turn|go to|Go to|gold|Gold|EXPERIENCE|Friendly|Bribe|strike|damage|armour|knock|kill|take|note|potion|Potion|spell|Fireball|Firefinger|key|ring|torch|lantern|rope|spike',s)]
    print(f'[{i}] ...'+' | '.join(keep)+'\n')
