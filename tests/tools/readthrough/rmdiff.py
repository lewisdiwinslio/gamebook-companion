import subprocess,re,difflib
D="/tmp/out4/Gamebooks/1 Tunnels and Trolls/2 More solo adventures/"
def secs(f,a,b):
    t=subprocess.run(['pdftotext','-f',str(a),'-l',str(b),'-layout',D+f,'-'],capture_output=True,text=True).stdout
    # split columns: crude: for each line split at large gap
    L=[];R=[]
    for ln in t.split('\n'):
        m=re.match(r'^(.{0,60}?\S)\s{3,}(\S.*)$',ln)
        if m and len(ln)>50: L.append(m.group(1)); R.append(m.group(2))
        else: L.append(ln); R.append('')
    # page-wise column join is complex; just use non-layout raw
    t=subprocess.run(['pdftotext','-f',str(a),'-l',str(b),D+f,'-'],capture_output=True,text=True).stdout
    parts=re.split(r'(?m)^\s*<([A-Z]{1,2})>\s',t)
    out={}
    for i in range(1,len(parts)-1,2):
        out.setdefault(parts[i],'')
        out[parts[i]]+=' '+re.sub(r'\s+',' ',parts[i+1])
    return out
o=secs("2010 - Khara Khangs Random Rainbow Maze.pdf",5,13)
d=secs("2010 - Khara Khangs Random Rainbow Maze - Deluxe edition.pdf",15,33)
for k in sorted(set(o)|set(d),key=lambda x:(len(x),x)):
    a=o.get(k,'').split(); b=d.get(k,'').split()
    sm=difflib.SequenceMatcher(None,a,b)
    ch=[(t,' '.join(a[i1:i2]),' '.join(b[j1:j2])) for t,i1,i2,j1,j2 in sm.get_opcodes() if t!='equal']
    print('==',k, len(a), len(b))
    for t,x,y in ch[:14]: print('   ',t,'|',x[:110],'=>',y[:160])
