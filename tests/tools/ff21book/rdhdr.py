import json,subprocess
from PIL import Image
H=json.load(open('hdr2.json')); out=[]
import os
os.makedirs('hc',exist_ok=True)
for i,(n,y0,y1,x0,x1) in enumerate(H):
    im=Image.open(f'img/p-{n:03d}.png').crop((x0-30,y0-20,x1+30,y1+20))
    im=im.resize((im.width,im.height)); p=f'hc/{i:03d}.png'; im.save(p)
    t=subprocess.run(['tesseract',p,'-','--psm','7','-c','tessedit_char_whitelist=0123456789'],capture_output=True,text=True).stdout.strip()
    out.append([n,y0,t])
json.dump(out,open('hdrnum.json','w'))
print(' '.join(o[2] for o in out))
