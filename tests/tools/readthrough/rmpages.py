import subprocess,re,json,sys
P,N,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]
res={}
for i in range(1,N+1):
    t=subprocess.run(['pdftotext','-f',str(i),'-l',str(i),'-layout',P,'-'],capture_output=True,text=True).stdout
    ks=[]
    for m in re.finditer(r'(?m)(?:^|\s{3,})<([A-Z]{1,2})>\s+[A-Z“"(]',t):
        if m.group(1) not in ks: ks.append(m.group(1))
    if ks: res[str(i)]=ks
json.dump(res,open(out,'w')); print(res)
