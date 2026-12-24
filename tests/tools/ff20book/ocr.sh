cd /tmp/ff20
pdftoppm -r 400 -gray -png "/mnt/user-data/uploads/6ab61eaf-Fighting_Fantasy_1982-1995__Puffin_20_--_198604dd_-_198703dd_--_Mark_Smith_-_Jamie_Thomson_--_9780140320879_-_9780440977957_--_Sword_of_the_Samurai.pdf" raw/r
python3 - <<'PY'
import glob,re
from PIL import Image
for f in sorted(glob.glob('/tmp/ff20/raw/r-*.png')):
    n=int(re.search(r'r-(\d+)',f).group(1)); im=Image.open(f); W,H=im.size
    im.crop((0,0,W//2,H)).save(f'/tmp/ff20/img/p-{2*n-1:03d}.png'); im.crop((W//2,0,W,H)).save(f'/tmp/ff20/img/p-{2*n:03d}.png')
PY
ls img/*.png | xargs -P 2 -I{} sh -c 'b=$(basename {} .png); tesseract {} txt/$b --psm 4 >/dev/null 2>&1; tesseract {} tsv/$b --psm 4 tsv >/dev/null 2>&1'
echo done > ocr.done
