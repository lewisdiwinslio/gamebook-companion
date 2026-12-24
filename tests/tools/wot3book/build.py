import json,glob,os,csv,collections,re
G=json.load(open('heads_fix.json'))
files=[os.path.basename(f)[:-4] for f in sorted(glob.glob('tsv/*.tsv'))]
lines=[]
for f in files:
    rows=list(csv.DictReader(open(f'tsv/{f}.tsv'),delimiter='\t',quoting=csv.QUOTE_NONE)); L=collections.OrderedDict()
    for r in rows:
        if r['level']!='5' or not r['text'].strip(): continue
        L.setdefault((r['block_num'],r['par_num'],r['line_num']),[]).append(r)
    for ws in L.values():
        y=min(int(w['top']) for w in ws)//2; y2=max(int(w['top'])+int(w['height']) for w in ws)//2
        t=' '.join(w['text'] for w in ws)
        if y>1290 and re.fullmatch(r'[\W\d]*',t): continue
        lines.append((files.index(f),y,y2,t))
lines.sort()
S={}
keys=sorted(G,key=int)
for i,k in enumerate(keys):
    b,y=G[k]; a=(files.index(b),y-6)
    if i+1<len(keys): nb,ny=G[keys[i+1]]; e=(files.index(nb),ny-6)
    else: e=(len(files),0)
    S[k]=' '.join(t for fi,y1,y2,t in lines if a<=(fi,y1)<e)
json.dump(S,open('secs.json','w'),indent=0)
print(len(S))
