import sys
from PIL import Image
ps=[int(x) for x in sys.argv[1].split(',')]; out=sys.argv[2]
ims=[Image.open('img/p-%03d.png'%p).convert('L') for p in ps]
ims=[i.resize((i.width//3,i.height//3)) for i in ims]
o=Image.new('L',(sum(i.width for i in ims),max(i.height for i in ims)),255); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width
o.save(out)
