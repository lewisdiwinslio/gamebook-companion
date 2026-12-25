import json,sys,re
S=json.load(open('secs.json'))
for k in range(int(sys.argv[1]),int(sys.argv[2])+1):
    t=' '.join(S[str(k)].split())
    print(f'{k}| {t}')
