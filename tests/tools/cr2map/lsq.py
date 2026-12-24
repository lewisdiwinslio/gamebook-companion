import json,subprocess,numpy as np
js=r'''global.window={};require('/home/claude/gamebook/books/cr2.js');const S=window.BOOKS.cr2.S;const D={North:[0,-1],South:[0,1],East:[1,0],West:[-1,0],'Through the doorway':[0,-1]};
const E=[];for(const [k,s] of Object.entries(S)){for(const st of s.s){if(st.t==='choose')for(const o of st.o){const t=(o[1].find(x=>x.t==='goto')||{}).to;if(D[o[0]]&&t)E.push([k,t,D[o[0]]]);}}}console.log(JSON.stringify(E));'''
open('/tmp/cr2/map/e.js','w').write(js)
E=json.loads(subprocess.run(['node','/tmp/cr2/map/e.js'],capture_output=True,text=True).stdout)
nodes=sorted({a for a,b,d in E}|{b for a,b,d in E},key=int); ix={n:i for i,n in enumerate(nodes)}
rows=[];bx=[];by=[]
for a,b,(dx,dy) in E:
    r=np.zeros(len(nodes)); r[ix[b]]=1; r[ix[a]]=-1; rows.append(r); bx.append(dx); by.append(dy)
r=np.zeros(len(nodes)); r[ix['501']]=1; rows.append(r*10); bx.append(0); by.append(0)
A=np.array(rows); X=np.linalg.lstsq(A,np.array(bx),rcond=None)[0]; Y=np.linalg.lstsq(A,np.array(by),rcond=None)[0]
pos={n:(round(float(X[ix[n]]),2),round(float(Y[ix[n]]),2)) for n in nodes}
json.dump({'pos':pos,'E':E},open('/tmp/cr2/map/lsq.json','w'))
bad=0
for a,b,(dx,dy) in E:
    vx,vy=pos[b][0]-pos[a][0],pos[b][1]-pos[a][1]
    ok=(dx==0 or np.sign(vx)==dx) and (dy==0 or np.sign(vy)==dy) and (abs(vx)>=abs(vy) if dx else abs(vy)>=abs(vx))
    if not ok: bad+=1; print('dir off',a,b,(dx,dy),round(vx,2),round(vy,2))
print(len(nodes),'nodes',bad,'off')
