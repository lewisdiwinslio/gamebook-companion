cd /tmp/ff19
pdftoppm -r 400 -gray -png "/mnt/user-data/uploads/520f5e90-Fighting_Fantasy_1982-1995__Puffin_19_--_19860130_-_198701dd_--_Steve_Jackson_--_9780140319217_-_9780440918431_--_Demons_of_the_Deep.pdf" raw/r
python3 - <<'PY'
import glob,re
from PIL import Image
for f in sorted(glob.glob('/tmp/ff19/raw/r-*.png')):
    n=int(re.search(r'r-(\d+)',f).group(1)); im=Image.open(f); W,H=im.size
    im.crop((0,0,W//2,H)).save(f'/tmp/ff19/img/p-{2*n-1:03d}.png'); im.crop((W//2,0,W,H)).save(f'/tmp/ff19/img/p-{2*n:03d}.png')
PY
ls img/*.png | xargs -P 2 -I{} sh -c 'b=$(basename {} .png); tesseract {} txt/$b --psm 4 >/dev/null 2>&1; tesseract {} tsv/$b --psm 4 tsv >/dev/null 2>&1'
echo done > ocr.done
