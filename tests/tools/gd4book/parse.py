import re,json
L=[l.split('|',6) for l in open('cols.txt').read().split('\n') if l]
L=[(int(a),int(b),int(c),int(d),int(e),t) for a,b,c,d,e,w_,t in L]; W=max(int(l[5]) for l in [x.split('|',6) for x in open('cols.txt').read().split('\n') if x])
# dedupe overlays
seen=[]; M=[]
for r in sorted(L,key=lambda r:(r[0],r[1],r[2],r[3])):
    if any(r[0]==q[0] and r[1]==q[1] and abs(r[2]-q[2])<6 and r[5]==q[5] for q in M[-6:]): continue
    M.append(r)
S={}; cur=None; order=[]; go=False
for pg,col,y,x0,x1,t in M:
    if not go:
        if re.search(r'(NOW )?TURN TO 1\b\.?\s*$',t): go=True
        continue
    tt=t.replace('l','1').replace('I','1') if re.fullmatch(r'\s*[0-9lI]{1,3}\s*',t) else t
    if cur is None and re.fullmatch(r'[\d ]{1,5}',tt.strip()): tt='1'
    m=re.fullmatch(r'\s*(\d{1,3})\s*',tt); cx=(x0+x1)/2
    if m and ((col==0 and W*0.17<cx<W*0.37) or (col==1 and W*0.65<cx<W*0.87)):
        n=int(m.group(1))
        if cur is None or n==cur+1 or (n not in S and cur<n<cur+5):
            cur=n; order.append((n,pg,col,y)); S.setdefault(n,[]); continue
    if cur is None: continue
    S[cur].append(t)
nums=[o[0] for o in order]
miss=[i for i in range(1,max(nums)+1) if i not in S]; dup=[n for n in set(nums) if nums.count(n)>1]
print('headers',len(nums),'max',max(nums),'missing',miss,'dup',dup)
print('jumps',[(a,b) for a,b in zip(nums,nums[1:]) if b!=a+1][:40])
json.dump({str(k):' '.join(v) for k,v in S.items()},open('secs.json','w'))
json.dump({str(o[0]):o[1] for o in order},open('pg.json','w'))
