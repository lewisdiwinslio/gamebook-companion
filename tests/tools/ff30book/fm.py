import json,csv,re
K=json.load(open('known.json'))
miss=[51, 76, 77, 79, 80, 87, 109, 114, 115, 116, 128, 174, 263, 264, 289, 309, 316, 317, 318, 329, 333, 334, 344, 345, 346, 352, 380]
def prev(k):
    j=k-1
    while str(j) not in K: j-=1
    return K[str(j)]
def nxt(k):
    j=k+1
    while str(j) not in K: j+=1
    return K[str(j)]
for k in miss:
    a=prev(k); b=nxt(k); out=[]
    for p in range(a[0],b[0]+1):
        rows=list(csv.reader(open('tsv/p-%03d.tsv'%p),delimiter='\t',quoting=csv.QUOTE_NONE))[1:]
        lines={}
        for r in rows:
            if len(r)>11 and r[11].strip(): lines.setdefault((r[2],r[3],r[4]),[]).append(r)
        for ln,ws in lines.items():
            if len(ws)<=2:
                y=int(ws[0][7]); x=int(ws[0][6])
                if p==a[0] and y<=a[1]+20: continue
                if p==b[0] and y>=b[1]-20: continue
                t=' '.join(w[11] for w in ws)
                if 600<x<1150 and len(t)<=6: out.append((p,y,x,t))
    print(k, a[:2], b[:2], out[:8])
