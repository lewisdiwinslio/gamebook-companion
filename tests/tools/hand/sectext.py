import json,glob,re,os,sys
def from_pages(d,pat='p-*.txt'):
    txt='\n'.join(open(f,errors='ignore').read() for f in sorted(glob.glob(f'{d}/{pat}')))
    S={}; cur=None; buf=[]
    for line in txt.splitlines():
        m=re.fullmatch(r'\s*(\d{1,3})\s*',line)
        if m:
            if cur: S.setdefault(cur,' '.join(buf))
            cur=m.group(1); buf=[]
        else: buf.append(line.strip())
    if cur: S.setdefault(cur,' '.join(buf))
    return S
def from_json(f):
    d=json.load(open(f))
    if isinstance(d,dict) and 'S' in d and isinstance(d['S'],dict): d=d['S']
    if isinstance(d,dict): return {str(k):(v if isinstance(v,str) else json.dumps(v)) for k,v in d.items()}
    return {}
SRC={'cr1':lambda:from_json('/tmp/cr1/sc.json'),'ff10':lambda:from_pages('/tmp/hoh'),'ff24':lambda:from_pages('/tmp/coh','p-*L.txt'),
 'ff2':lambda:from_pages('/tmp/coc'),'ff9':lambda:from_pages('/tmp/csw'),'lw1':lambda:from_json('/tmp/lw1/secs.json'),'lw2':lambda:from_json('/tmp/lw2/secs.json'),
 'lw3':lambda:from_json('/tmp/lw3/secs.json'),'gd1':lambda:from_json('/tmp/gd1/secs.json'),'gq1':lambda:from_json('/tmp/gq1/secs.json'),'fl1':lambda:from_json('/tmp/fl1/secs.json')}
if __name__=='__main__':
    X=json.load(open('/tmp/xp.json'))
    for k in X:
        if k not in SRC: print('##',k,'no source'); continue
        S=SRC[k](); print('######',k,len(S))
        for i,(A,B,ra,rb,ev) in enumerate(X[k]):
            if ra==rb: continue
            print(f'#{k}.{i} {A} <-> {B}')
            for e in ev[:2]:
                a,b=e.split('>'); t=S.get(a,'?'); t=re.sub(r'\s+',' ',t)
                # show the sentence leading to b
                j=t.find(b); seg=t[max(0,j-260):j+8] if j>=0 else t[:260]
                print('   ',e,'::',seg)
