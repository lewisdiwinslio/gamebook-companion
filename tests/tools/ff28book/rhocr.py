import glob,re,json,subprocess,numpy as np
from PIL import Image
rh={}; raw={}
for f in sorted(glob.glob('img/p-*.png')):
    n=int(re.search(r'p-(\d+)',f).group(1))
    if n<32 or n>273 or n in (255,256): continue
    im=Image.open(f).convert('L'); a=np.array(im)[:300]<128
    a[:, :100]=False; a[:, -100:]=False
    ys,xs=np.where(a)
    if len(xs)<50: continue
    # take the largest ink row band in the head area
    rows=a.sum(1); 
    box=(max(0,xs.min()-20),max(0,ys.min()-15),min(im.width,xs.max()+20),min(300,ys.max()+15))
    c=im.crop(box); c.save('/tmp/ff14/rhc.png')
    t=subprocess.run(['tesseract','/tmp/ff14/rhc.png','-','--psm','7','-c','tessedit_char_whitelist=0123456789-'],capture_output=True,text=True).stdout.strip()
    raw[n]=t
    m=re.fullmatch(r'(\d{1,3})-+(\d{1,3})',t) or re.fullmatch(r'(\d{1,3})',t)
    if m:
        a_=int(m.group(1)); b_=int(m.group(2)) if m.lastindex==2 else a_
        if a_<=b_<=400 and b_-a_<8: rh[n]=[a_,b_]
json.dump(raw,open('rhraw.json','w'))
# keep only monotone entries (longest increasing chain)
ks=sorted(rh); best={}
import bisect
L=[(k,rh[k]) for k in ks]
dp=[1]*len(L); pr=[-1]*len(L)
for i in range(len(L)):
    for j in range(i):
        if L[j][1][1]<L[i][1][0] and L[i][1][0]-L[j][1][1] <= 8*(L[i][0]-L[j][0]) and dp[j]+1>dp[i]: dp[i]=dp[j]+1; pr[i]=j
i=max(range(len(L)),key=lambda i:dp[i]); keep={}
while i>=0: keep[L[i][0]]=L[i][1]; i=pr[i]
dropped=[(k,rh[k]) for k in ks if k not in keep]
print('kept',len(keep),'dropped',dropped)
json.dump(keep,open('rh.json','w'))
