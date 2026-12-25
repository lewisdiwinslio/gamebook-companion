import json,re,sys
S=json.load(open('secs.json'))
D=json.load(open('desc.json')) if False else None
left=[]
for fn in ['w/s1.js','w/s2.js','w/s3.js']:
    t=open(fn).read(); out=[]
    for line in t.split('\n'):
        m=re.match(r"def\((\d+)",line)
        if m and '/*?*/' in line:
            k=m.group(1); txt=S.get(k,'')
            # numbers in ocr text
            nums=set(re.findall(r'\d+',txt))
            marks=re.findall(r'(\d+)/\*\?\*/',line)
            if all(x in nums for x in marks):
                line=line.replace('/*?*/','')
            else: left.append((k,[x for x in marks if x not in nums]))
        out.append(line)
    open(fn,'w').write('\n'.join(out))
print(len(left)); print(left)
