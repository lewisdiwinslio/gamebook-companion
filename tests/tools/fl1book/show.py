import json,sys,re
S=json.load(open('/tmp/fl1/secs2.json'))['S']
a,b=int(sys.argv[1]),int(sys.argv[2])
for k in range(a,b+1):
    t=S[str(k)]
    # keep line breaks only before option lines
    lines=[l.strip() for l in t.split('\n') if l.strip()]
    out=[];buf=''
    for l in lines:
        if re.search(r'turn to \d+$',l) and len(l)<90 and ('   ' in l or l.startswith('turn to')): 
            if buf: out.append(buf); buf=''
            out.append('  > '+re.sub(r'\s{3,}',' → ',l))
        else: buf=(buf+' '+l).strip()
    if buf: out.append(buf)
    print(f'[{k}]',' \n'.join(out)); print()
