import csv,json,sys
A=json.load(open('assign.json'))
for k in map(int,sys.argv[1:]):
    a=A.get(str(k-1)); b=A.get(str(k+1))
    print(k,a,b)
    for p in range(a[0],(b[0] if b else a[0]+1)+1):
        rows=list(csv.reader(open('tsv/p-%03d.tsv'%p),delimiter='\t',quoting=csv.QUOTE_NONE))[1:]
        for r in rows:
            if len(r)>11 and r[11].strip() and len(r[11].strip())<=4 and 650<int(r[6])<1050 and int(r[9])>24 and int(r[8])<140:
                y=int(r[7])
                if (p==a[0] and y<=a[1]) or (b and p==b[0] and y>=b[1]): continue
                # isolated line: no other words on same line
                same=[q for q in rows if len(q)>11 and q[11].strip() and abs(int(q[7])-y)<15 and q is not r]
                if len(same)==0: print('   ',p,repr(r[11]),r[6],y)
