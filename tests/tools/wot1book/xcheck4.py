import os,re,json,subprocess,difflib
files=sorted(f for f in os.listdir('txt2') if f.endswith('.txt'))
T=' '.join(open('txt2/'+f).read() for f in files).replace('\n',' ')
seq2=[int(x) for x in re.findall(r"[Tt]\s*u\s*r\s*n\s*\.?\s*t\s*o[\s\W]{0,12}?(\d{1,3})(?!\d)",T)]
raw=json.load(open('secs_raw.json'))
T1=' '.join(raw[k] for k in sorted(raw,key=int))
seq1=[int(x) for x in re.findall(r"[Tt]\s*u\s*r\s*n\s*\.?\s*t\s*o[\s\W]{0,12}?(\d{1,3})(?!\d)",T1)]
print(len(seq1),len(seq2))
sm=difflib.SequenceMatcher(None,seq1,seq2,autojunk=False)
for op,a1,a2,b1,b2 in sm.get_opcodes():
    if op!='equal': print(op,'ocr1',seq1[max(0,a1-2):a2+2],'ocr2',seq2[max(0,b1-2):b2+2])
