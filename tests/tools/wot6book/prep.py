import glob, os, sys
from PIL import Image
base = sys.argv[1]
os.makedirs(base + '/pp', exist_ok=True); os.makedirs(base + '/half', exist_ok=True)
for f in sorted(glob.glob(base + '/pg/*.png')):
    b = os.path.basename(f)[2:-4]
    im = Image.open(f).rotate(-90, expand=True)
    im.save(f'{base}/pp/{b}.png')
    w, h = im.size
    im.crop((0, 0, w // 2, h)).save(f'{base}/half/{b}a.png')
    im.crop((w // 2, 0, w, h)).save(f'{base}/half/{b}b.png')
print('ok')
