import numpy as np,json,sys
from PIL import Image
ANG=json.load(open('/tmp/wot3/angles.json'))
def locate(b,ya):
    img=Image.open(f'/tmp/wot3/half/{b}.png').convert('L').rotate(ANG.get(b,0),fillcolor=255)
    im=np.array(img); H,W=im.shape; ink=im<140; ink[:,:30]=False; ink[:,W-30:]=False
    er=ink.copy(); er[:,1:-1]=ink[:,:-2]&ink[:,1:-1]&ink[:,2:]
    cx=W/2; best=None
    for y in range(max(0,ya-60),min(H-20,ya+60)):
        band=er[y:y+20]; col=band.sum(0); c=np.where(col>0)[0]
        if not len(c): continue
        mid=col[int(cx-90):int(cx+90)].sum(); out=col.sum()-mid
        sc=mid-3*out
        if best is None or sc>best[0]: best=(sc,y)
    # top of that band
    y=best[1]
    while y>0 and er[y-1,int(cx-90):int(cx+90)].sum()>0: y-=1
    return y
if __name__=='__main__':
    G=json.load(open('/tmp/wot3/heads_comb.json'))
    for k,b,ya in [('158','056b',760),('202','068b',994),('260','083b',880),('371','117a',516),('372','117a',1080),('373','117a',1244)]:
        G[k]=[b,locate(b,ya)]; print(k,G[k])
    json.dump(G,open('/tmp/wot3/heads_comb.json','w')); print(len(G))
