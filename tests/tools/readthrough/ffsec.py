import re,glob,json,sys,os
d,out=sys.argv[1],sys.argv[2]
files=sorted(glob.glob(d+'/p-*[LR].txt'), key=lambda f:(int(re.search(r'p-(\d+)',f).group(1)), f.endswith('R.txt')))
T='\n'.join(open(f,errors='ignore').read() for f in files)
parts=re.split(r'(?m)^\s*(\d{1,3})\s*$',T)
S={}
for i in range(1,len(parts)-1,2):
    k=parts[i]; body=re.sub(r'\s+',' ',parts[i+1]).strip()
    if len(body)>20 and (k not in S or len(body)>len(S[k])): S[k]=body
json.dump(S,open(out,'w')); print(len(S))
