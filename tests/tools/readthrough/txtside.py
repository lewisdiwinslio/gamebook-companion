import json,sys,re,textwrap
S=json.load(open(sys.argv[1]))['secs'];D=json.load(open(sys.argv[2]))
lo,hi=int(sys.argv[3]),int(sys.argv[4])
def key(k):
    m=re.match(r'^(\d+)([A-Za-z]*)$',k); return (int(m.group(1)),m.group(2)) if m else (999,k)
ks=sorted(set([k for k in list(S)+list(D) if re.match(r'^\d+[A-Za-z]*$',k) and lo<=key(k)[0]<=hi]),key=key)
for k in ks:
    print('=====',k); print('BOOK:',S.get(k,'(none)')[:1500])
    print('GUIDE:'); print('\n'.join(D.get(k,['(none)'])))
