import json,numpy as np
from PIL import Image
from scipy import ndimage
H=json.load(open('/tmp/cr1/H.json'))
res={}
for k in sorted(H,key=int):
    p,y=H[k]; y=int(y)
    im=np.array(Image.open('/tmp/cr1/pp/q%03d%s.png'%(p//2,'ab'[p%2])).convert('L'))
    c=im[2*y-30:2*y+34, 400:1560]<110
    lab,n=ndimage.label(c)
    objs=ndimage.find_objects(lab)
    comps=[i+1 for i,s in enumerate(objs) if 22<=s[0].stop-s[0].start<=52 and (s[1].stop-s[1].start)<45]
    if not comps: res[k]=None; continue
    mask=np.isin(lab,comps)
    ys,xs=np.nonzero(mask)
    # keep the densest horizontal cluster
    med=np.median(xs); keep=np.abs(xs-med)<80; ys,xs=ys[keep],xs[keep]
    best=None
    for s in np.linspace(-0.1,0.45,23):
        xx=np.round(xs+(ys-ys.mean())*s).astype(int)
        w=len(np.unique(xx))
        if best is None or w<best[0]: best=(w,s)
    res[k]=round(float(best[1]),2)
json.dump(res,open('/tmp/cr1/ital.json','w'))
it=[k for k,v in res.items() if v is not None and v>=0.15]
print(len(it),it)
print('none',[k for k,v in res.items() if v is None])
