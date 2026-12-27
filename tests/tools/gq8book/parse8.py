# GrailQuest PDF (ABBYY text layer, two book pages per PDF page): lines with boxes, then sections by their centered headers.
import re,json,html,sys,subprocess
key,pdf=sys.argv[1],sys.argv[2]; D=f'/tmp/{key}'
subprocess.run(['pdftotext','-bbox-layout',pdf,f'{D}/bb.html'],stderr=subprocess.DEVNULL)
s=open(f'{D}/bb.html').read()
pages=re.findall(r'<page width="([\d.]+)" height="([\d.]+)">(.*?)</page>',s,re.S)
out=[]
for pi,(w,h,body) in enumerate(pages,1):
    w=float(w)
    for ln in re.findall(r'<line xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</line>',body,re.S):
        x0,y0,x1,y1=map(float,ln[:4]); t=html.unescape(' '.join(re.findall(r'<word[^>]*>(.*?)</word>',ln[4])))
        half=0 if x1<=w/2+5 else 1 if x0>=w/2-5 else (0 if (x0+x1)/2<w/2 else 1)
        if re.fullmatch(r'\d{1,3}',t.strip()) and x0>=w/2-25: half=1
        out.append((pi,half,round(y0,1),round(x0,1),round(x1,1),t,w))
out.sort(key=lambda r:(r[0],r[1],r[2],r[3]))
open(f'{D}/lines.txt','w').write('\n'.join('|'.join(map(str,r[:6])) for r in out))
S={}; cur=None; order=[]; FL={}; maxsec=int(sys.argv[3]) if len(sys.argv)>3 else 999; endpg=int(sys.argv[4]) if len(sys.argv)>4 else 9999
for pg,hf,y,x0,x1,t,w in out:
    ts=t.strip()
    if pg>=endpg: break
    cx=(x0+x1)/2; q=w/4
    ts2={'1ll':'111','lll':'111','Ill':'111','11l':'111','1l1':'111','l':'1','I':'1'}.get(ts,ts)
    m2=re.fullmatch(r'(\d{1,3})\s*(\**)\s*B\s*(\([^)]*\))?',ts2)
    if m2: ts2=m2.group(1)+' '+(m2.group(2) or '*')+(m2.group(3) or '')
    ts2=re.sub(r'^(\d{1,3}) B(\**)',lambda m_:m_.group(1)+' '+m_.group(2),ts2); ts2=re.sub(r'\s*Special$','',ts2)
    m=re.fullmatch(r'(\d{1,3})\s*((?:\*\s*)+(?:\([^)]*\))?)?',ts2)
    if m and cur is None and m.group(1)=='1': cur=1; order.append((1,pg,hf,y)); S.setdefault(1,[]); continue
    if m and cur is not None and int(m.group(1))==cur+1 and not (abs(cx-(q if hf==0 else 3*q))<45): print("FORCED",m.group(1),pg,hf,x0); cur=int(m.group(1)); order.append((cur,pg,hf,y)); S.setdefault(cur,[]); continue
    if m and abs(cx-(q if hf==0 else 3*q))<70 and int(m.group(1))<=maxsec and (m.group(2) or abs(cx-(q if hf==0 else 3*q))<45):
        cur=int(m.group(1)); order.append((cur,pg,hf,y)); S.setdefault(cur,[]);
        if m.group(2): FL[str(cur)]=m.group(2).strip()
        continue
    if y<29: continue
    if cur is None: continue
    S[cur].append(ts)
s={str(k):' '.join(v) for k,v in S.items()}
nums=[o[0] for o in order]
print('headers',len(nums),'max',max(nums),'missing',[i for i in range(1,max(nums)+1) if str(i) not in s],'dup',sorted({n for n in nums if nums.count(n)>1}))
print('order breaks',[(a,b) for a,b in zip(nums,nums[1:]) if b!=a+1][:30])
json.dump(s,open(f'{D}/secs.json','w')); json.dump(FL,open(f'{D}/flags.json','w')); print('flags',FL); json.dump({str(o[0]):[o[1],o[2],o[3]] for o in order},open(f'{D}/pg.json','w'))
open(f'{D}/all.txt','w').write('\n'.join(f'## {k}\n{s[k]}\n' for k in sorted(s,key=int)))
