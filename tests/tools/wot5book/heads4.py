import glob,numpy as np,json,subprocess,os,sys
from PIL import Image
out=[]; ang={}
ANG=json.load(open('/tmp/wot5/angles.json'))
fl=sorted(glob.glob('/tmp/wot5/half/*.png'))
for f in fl:
    b=os.path.basename(f)[:-4]
    if b<'005b': continue
    img=Image.open(f).convert('L')
    sm=img.resize((img.width//2,img.height//2))
    best=None
    if b in ANG: best=(0,ANG[b])
    for a in ([] if b in ANG else np.arange(-2.5,2.51,0.1)):
        r=np.array(sm.rotate(a,fillcolor=255,resample=Image.BILINEAR))<140
        v=r.sum(1).astype(float); sc=((v[1:]-v[:-1])**2).sum()
        if best is None or sc>best[0]: best=(sc,a)
    a=float(best[1]); ang[b]=a
    imr=img.rotate(a,fillcolor=255,resample=Image.BILINEAR)
    im=np.array(imr); H,W=im.shape
    ink=im<140; ink[:,:30]=False; ink[:,W-30:]=False
    er=ink.copy(); er[:,1:-1]=ink[:,:-2]&ink[:,1:-1]&ink[:,2:]; er[:,0]=False; er[:,-1]=False
    dl=er.copy(); dl[:,1:]|=er[:,:-1]; dl[:,:-1]|=er[:,1:]
    ink=dl
    rows=ink.sum(1)>2
    ext=[];y=0
    while y<H:
        if rows[y]:
            s=y
            while y<H and rows[y]: y+=1
            cc=np.where(ink[s:y].sum(0)>0)[0]
            if len(cc): ext.append((s,y,cc[0],cc[-1]))
        else: y+=1
    long_=[x for x in ext if x[3]-x[2]>400]
    if len(long_)<3: continue
    L=np.percentile([x[2] for x in long_],20); R=np.percentile([x[3] for x in long_],80); cx=(L+R)/2
    for (s,e,a0,z) in ext:
        if s>1290 or not (13<=e-s<=40): continue
        col=ink[s:e].sum(0); cols=np.where(col>=1)[0]
        cl=[];st=cols[0];pv=cols[0]
        for c in cols[1:]:
            if c-pv>18: cl.append((st,pv)); st=c
            pv=c
        cl.append((st,pv))
        wt=[col[q[0]:q[1]+1].sum() for q in cl]
        main=cl[int(np.argmax(wt))]
        rest=sorted(wt)[-2] if len(wt)>1 else 0
        a0,z=main
        if rest>45 or z-a0>120 or z-a0<8 or abs((a0+z)/2-cx)>50: continue
        crop=Image.fromarray(im[max(0,s-6):e+6,max(0,a0-12):z+12]); crop=crop.resize((crop.width*3,crop.height*3)); p=f'/tmp/wot5/hd4/{b}_{s}.png'; crop.save(p)
        t=subprocess.run(['tesseract',p,'-','--psm','7','-c','tessedit_char_whitelist=0123456789'],capture_output=True,text=True).stdout.strip()
        out.append([b,int(s),t,int(a0),int(z),a])
json.dump(out,open('/tmp/wot5/heads4.json','w')); json.dump(ang,open('/tmp/wot5/angles.json','w')); print(len(out))
