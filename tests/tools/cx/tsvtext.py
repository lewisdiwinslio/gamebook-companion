import csv,json,sys,re,os
d=sys.argv[1]; out={}
for f in os.listdir(d):
    if not f.endswith('.c.tsv'): continue
    k=f.split('.')[0]; lines={}
    for r in csv.DictReader(open(os.path.join(d,f)),delimiter='\t',quoting=csv.QUOTE_NONE):
        try: c=float(r['conf'])
        except: continue
        t=(r['text'] or '').strip()
        if c<40 or not t: continue
        key=(int(r['block_num']),int(r['par_num']),int(r['line_num']))
        lines.setdefault(key,[]).append(t)
    L=[' '.join(v) for k2,v in sorted(lines.items())]
    def good(l):
        toks=l.split(); w=sum(1 for t in toks if re.fullmatch(r"[‘’'\"“”(]*[A-Za-z][a-z’']+[,.;:!?’'”\")]*|\d{1,3}[.,)?]*",t))
        return w>=2 and w/len(toks)>=0.5 or (len(toks)<=3 and re.search(r'\d',l) and w>=1)
    t=' '.join(l for l in L if good(l)); t=re.sub(r'-\s+(\w)',r'\1',t)
    out[k]=t
json.dump(out,open(sys.argv[2],'w'))
