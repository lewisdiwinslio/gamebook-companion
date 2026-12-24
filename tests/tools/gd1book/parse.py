import re,json
L=[l.split('|',4) for l in open('/tmp/gd1/cols.txt').read().split('\n')]
S={}; cur=None; order=[]
for pg,col,y,x,t in L:
    pg,col,y,x=int(pg),int(col),int(y),int(x)
    if pg<7: continue
    m=re.fullmatch(r'\s*(\d{1,3})\s*',t)
    if m and ((col==0 and 120<x<200) or (col==1 and 400<x<480)):
        n=int(m.group(1)); cur=n; order.append((n,pg,col,y)); S.setdefault(n,[]); continue
    if cur is None: continue
    S[cur].append(t)
nums=[o[0] for o in order]
miss=[i for i in range(1,max(nums)+1) if i not in S]; dup=[n for n in set(nums) if nums.count(n)>1]
print('headers',len(nums),'max',max(nums),'missing',miss,'dup',dup)
print('jumps',[(a,b) for a,b in zip(nums,nums[1:]) if b!=a+1][:40])
json.dump({str(k):' '.join(v) for k,v in S.items()},open('/tmp/gd1/secs.json','w'))
json.dump({str(o[0]):o[1] for o in order},open('/tmp/gd1/pg.json','w'))
