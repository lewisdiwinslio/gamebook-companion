# The final list of headers: the numbering, with corrections checked by eye (manual.json: number -> [page, top, bottom]).
import json,sys,os
D=sys.argv[1]; A={n:h[:3] for n,h in json.load(open(f'{D}/hnum.json'))}
M=json.load(open(f'{D}/manual.json')) if os.path.exists(f'{D}/manual.json') else {}
for k,v in M.items(): A[int(k)]=v
L=sorted(A.items()); bad=[(a,b) for (a,pa),(b,pb) in zip(L,L[1:]) if (pa[0],pa[1])>=(pb[0],pb[1])]
N=max(A); print('paragraphs',N,'missing',[k for k in range(1,N+1) if k not in A],'out of order',bad)
json.dump({str(k):v for k,v in L},open(f'{D}/H.json','w'))
