# Compare every "to N" and every number in each section of the text layer (secs.json) with a second OCR pass (tesseract
# on page images rendered at 200 dpi in img/). Prints the sections where a number is missing from the second pass.
import json,re,glob
secs=json.load(open('/tmp/gq1/secs.json')); pg=json.load(open('/tmp/gq1/pg.json'))
T={int(re.search(r'p-(\d+)',f).group(1)):open(f).read() for f in glob.glob('/tmp/gq1/img/p-*.png.t.txt')}
bad=[]
for sid,txt in secs.items():
    p=int(pg[sid]); near=' '.join(T.get(q,'') for q in range(p-1,p+8)).replace('l','1').replace('O','0')
    have=set(re.findall(r'\d+',near)); t2=re.sub(r'(\d) (\d)',r'\1\2',txt)
    bad+=[(sid,m) for m in set(re.findall(r'\d+',t2)) if m not in have and m!=sid]
print(len(bad),bad)
