import re,html,sys
s=open('bbox.html').read(); pages=s.split('<page ')[1:]; out=[]
for pi,p in enumerate(pages,1):
    w=float(re.search(r'width="([\d.]+)"',p).group(1))
    for ln in re.finditer(r'<line xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</line>',p,re.S):
        x0,y0,x1,y1=map(float,ln.groups()[:4]); t=html.unescape(' '.join(re.findall(r'>([^<]*)</word>',ln.group(5))))
        out.append(f'{pi}|{0 if x0<w/2 else 1}|{int(y0)}|{int(x0)}|{int(x1)}|{int(w)}|{t}')
open('cols.txt','w').write('\n'.join(out))
