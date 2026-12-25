cd /tmp/ff35
pdftoppm -r 400 -gray -png "/mnt/user-data/uploads/77bdd92c-Fighting_Fantasy_1982-1995__Puffin_35_--_19881010_--_Luke_Sharp_--_9780140326758_--_Daggers_of_Darkness.pdf" raw/r
python3 - <<'PY'
import glob,re
from PIL import Image
for f in sorted(glob.glob('/tmp/ff35/raw/r-*.png')):
    n=int(re.search(r'r-(\d+)',f).group(1)); im=Image.open(f); W,H=im.size
    im.crop((0,0,W//2,H)).save(f'/tmp/ff35/img/p-{2*n-1:03d}.png'); im.crop((W//2,0,W,H)).save(f'/tmp/ff35/img/p-{2*n:03d}.png')
PY
ls img/*.png | xargs -P 2 -I{} sh -c 'b=$(basename {} .png); tesseract {} txt/$b --psm 4 >/dev/null 2>&1; tesseract {} tsv/$b --psm 4 tsv >/dev/null 2>&1'
echo done > ocr.done
