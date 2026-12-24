import glob,numpy as np,json,subprocess,os
from PIL import Image
out=[]
for f in sorted(glob.glob('/tmp/wot3/half/*.png')):
    b=os.path.basename(f)[:-4]
    im=np.array(Image.open(f).convert('L')); H,W=im.shape
    ink=im<128
    colsum=ink.sum(0); ok=(colsum>H*0.015)&(colsum<H*0.35)
    # strip edge shadows: drop columns within 40px of the edges that are dense
    best=(0,0,0); st=None; gap=0
    for x in range(W):
        if ok[x]:
            if st is None: st=x
            last=x; gap=0
        elif st is not None:
            gap+=1
            if gap>25:
                if last-st>best[0]: best=(last-st,st,last)
                st=None
    if st is not None and last-st>best[0]: best=(last-st,st,last)
    if best[0]<200: continue
    x0,x1=best[1],best[2]; cx=(x0+x1)//2
    rows=ink[:,x0:x1+1].sum(1)>0
    y=0
    while y<H:
        if rows[y]:
            s=y
            while y<H and rows[y]: y+=1
            seg=ink[s:y,x0:x1+1]; cc=np.where(seg.sum(0)>0)[0]
            if 12<=y-s<=40 and len(cc) and s<H-70:
                tot=seg.sum(); cen=ink[s:y,cx-75:cx+75].sum()
                c2=np.where(ink[s:y,cx-75:cx+75].sum(0)>0)[0]
                a,bq=(cx-75+c2[0],cx-75+c2[-1]) if len(c2) else (0,0)
                if tot>60 and cen/max(1,tot)>0.9:
                    crop=Image.fromarray(im[max(0,s-6):y+6,max(0,a-10):bq+10]); crop=crop.resize((crop.width*3,crop.height*3)); p=f'/tmp/wot3/hd/{b}_{s}.png'; crop.save(p)
                    t=subprocess.run(['tesseract',p,'-','--psm','7','-c','tessedit_char_whitelist=0123456789'],capture_output=True,text=True).stdout.strip()
                    out.append([b,s,y,t,int(a),int(bq)])
        y+=1
json.dump(out,open('/tmp/wot3/heads2.json','w'))
print(len(out))
