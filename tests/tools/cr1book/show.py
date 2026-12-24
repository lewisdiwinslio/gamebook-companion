import json,sys,re
S=json.load(open('/tmp/cr1/sc.json')); R=json.load(open('/tmp/cr1/sz.json'))
a,b=int(sys.argv[1]),int(sys.argv[2])
for i in range(a,b+1):
    t=S[str(i)]; r=R[str(i)]
    nums=re.findall(r'\d{1,3}',r); tn=re.findall(r'\d{1,3}',t)
    extra='' if nums==tn else '  ##RAWNUMS '+' '.join(nums)
    print(f'[{i}] {t}{extra}')
