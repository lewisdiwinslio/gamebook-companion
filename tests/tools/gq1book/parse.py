import re,json
L=[l.split('|',4) for l in open('/tmp/gq1/cols.txt').read().split('\n')]
S={}; cur=None; order=[]; bribe=set(); cap=[]
for pg,col,y,x,t in L:
    pg,col,y,x=int(pg),int(col),int(y),int(x)
    if y<50 and (x<75 or x>515) and re.fullmatch(r'[\d\- ]{1,9}',t.strip()): continue  # running heads
    m=re.fullmatch(r'\s*(\d{1,3}|1ll)\s*((?:\*\s*)+[B8](?:\s*\([^)]*\))?)?\s*',t)
    if m and ((col==0 and 90<x<240) or (col==1 and 370<x<530)):
        n=111 if m.group(1)=='1ll' else int(m.group(1)); cur=n; order.append((n,pg,col,y)); S.setdefault(n,[])
        if m.group(2): bribe.add((n,m.group(2).count('*'),m.group(2)))
        continue
    if pg==67 and col==1 and y==437: cur=107; order.append((107,pg,col,y)); S.setdefault(107,[])
    if re.match(r'^\d{1,3} [A-Z][a-z]',t) and ((col==0 and x>60) or (col==1 and x>345)): cap.append((pg,t)); continue  # picture captions
    if cur is None: continue
    S[cur].append(t)
nums=[o[0] for o in order]
miss=[i for i in range(1,max(nums)+1) if i not in S]; dup=[n for n in set(nums) if nums.count(n)>1]
print('headers',len(nums),'max',max(nums),'missing',miss,'dup',dup,'bribe',sorted(bribe))
print('jumps',[(a,b) for a,b in zip(nums,nums[1:]) if b!=a+1])
json.dump({str(k):' '.join(v) for k,v in S.items()},open('/tmp/gq1/secs.json','w'))
json.dump({str(o[0]):o[1] for o in order},open('/tmp/gq1/pg.json','w'))
print('captions',len(cap))
