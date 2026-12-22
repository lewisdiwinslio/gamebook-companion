import subprocess,re,json,sys
F="/tmp/out4/Gamebooks/1 Tunnels and Trolls/2 More solo adventures/2011 - Vvvarrrs Qiip.pdf"
t=subprocess.run(['pdftotext','-f','14','-l','58',F,'-'],capture_output=True,text=True).stdout
t=re.sub(r'\n\s*\d{1,2}\s*\n','\n',t)
parts=re.split(r'(?m)^\s*<(\d{1,2})>\s*(?=[A-Z“"(])',t)
P={}
for i in range(1,len(parts)-1,2):
    k=parts[i]
    if k not in P: P[k]=re.sub(r'\s+',' ',parts[i+1]).strip()
D=json.load(open('/tmp/rt/vq.desc.json'))
lo,hi=int(sys.argv[1]),int(sys.argv[2])
for n in range(lo,hi+1):
    k=str(n); print('=== <%s> '%k+P.get(k,'(missing)')[:3000])
    for kk in [k]+[x for x in D if x.startswith(k) and x!=k and x[len(k):].isalpha()]:
        print('  ['+kk+']'); print('\n'.join('    '+l for l in D.get(kk,[]))[:2500])
