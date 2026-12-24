import json,re
S=json.load(open('/tmp/ff11/secs.json')); D=json.load(open('/tmp/ff11/desc.json'))
fix={'g':'9','o':'0','O':'0','Q':'9','q':'9','l':'1','I':'1','S':'5','B':'8','&':'8','s':'5'}
bad=0
for k in sorted(S,key=int):
  t=re.sub(r'\s+',' ',S[k])
  a=set()
  for m in re.finditer(r'(?:[Tt]urn|[Gg]o|[Rr]eturn) (?:back |on )?to ([0-9gOoQqlISB&s]{1,3})\b',t):
    a.add(''.join(fix.get(ch,ch) for ch in m.group(1)))
  g=D.get(k,[])+sum([D[x] for x in D if re.fullmatch(k+'[a-z]',x)],[])
  b=set()
  for l in g:
    for m in re.findall(r'→ (\d+)',l): b.add(m)
  if a-b or b-a: print(k,'book:',sorted(a-b),'guide:',sorted(b-a), '|', t[-140:]); bad+=1
print('mismatch',bad)
