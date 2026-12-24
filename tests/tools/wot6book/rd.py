import re,sys
t=open('/tmp/wot6/all.txt').read()
parts=re.split(r'^### (\d+)\s*$',t,flags=re.M)
D={int(parts[i]):parts[i+1] for i in range(1,len(parts),2)}
a,b=int(sys.argv[1]),int(sys.argv[2])
for k in range(a,b+1):
    s=re.sub(r'[|_~©°«»]',' ',D[k]); s=re.sub(r'\s+',' ',s).strip(); s=re.sub(r'(\w)- (\w)',r'\1\2',s)
    print(f'{k}: {s}')
