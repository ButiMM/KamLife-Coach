import sys,os,json,numpy as np
sys.path.insert(0,'/home/claude/demo')
import body as B
from body import V,F,W,order,head,tail
sex=os.environ.get('SEX','f')
PB=B.B
keep=['root','spine05','spine04','spine03','spine02','spine01','neck01','neck02','neck03','head']
for s in('.L','.R'):
    keep+=[b+s for b in('clavicle','shoulder01','upperarm01','lowerarm01','lowerarm02','wrist','upperleg01','lowerleg01','foot')]
    keep+=[f'finger{f}-{k}{s}' for f in range(1,6) for k in(1,2,3)]
    keep+=['toe'+s]
parent={}
def owner(b):
    x=b
    while x:
        if x.startswith('toe'):return 'toe'+x[-2:]
        if x in keep:return x
        x=PB[x]['parent']
    return 'root'
own=[keep.index(owner(b)) for b in order]
ids=sorted({i for f in F['body'] for i in f});mp={i:k for k,i in enumerate(ids)}
# eyeballs fill the sockets
eye=[g for g in F if 'eye' in g and 'lash' not in g];print([ (g,len(F[g])) for g in F if 'joint' not in g][:30],eye)
faces=[f for f in F['body']]
P=V[ids].copy();n=len(ids)
w=np.zeros((n,len(keep)),np.float32)
for k,o in enumerate(own):w[:,o]+=W[ids][:,k]
tri=[]
for f in faces:
    q=[mp[i] for i in f];tri+=[[q[0],q[1],q[2]]]+([[q[0],q[2],q[3]]] if len(q)==4 else [])
tri=np.array(tri)
nb=[set() for _ in range(n)]
for f in faces:
    q=[mp[i] for i in f]
    for a,b in zip(q,q[1:]+q[:1]):nb[a].add(b);nb[b].add(a)
def lap(mask,it,lam=.5):
    idx=np.where(mask>0)[0]
    for _ in range(it):
        c=P.copy()
        for i in idx:P[i]=c[i]+lam*mask[i]*(c[list(nb[i])].mean(0)-c[i])
def nrm():
    N=np.zeros_like(P);a=np.cross(P[tri[:,1]]-P[tri[:,0]],P[tri[:,2]]-P[tri[:,0]])
    for k in range(3):np.add.at(N,tri[:,k],a)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
fw=sum(w[:,keep.index(b)] for b in('foot.L','foot.R','toe.L','toe.R'))
if 0:pass
fm=ss(.3,.9,fw)*ss(.125,.085,P[:,2])

lo=P[fm>.9][:,2].min();
lo=P[:,2].min();P[:,2]-=lo;DZ=lo
# clean body under the outfit
z=P[:,2];x=np.abs(P[:,0]);y=P[:,1]
trunk=w[:,:6].sum(1)
lap(ss(.5,.9,trunk)*ss(.80,.86,z)*ss(1.42,1.36,z),6 if sex=='f' else 2,.5)
if sex=='f':
  for sg in(1,-1):
    c=np.where((P[:,0]*sg>.03)&(z>1.10)&(z<1.32)&(trunk>.6))[0];ap=P[c[np.argmin(P[c,1])]].copy();lap(np.exp(-(((P-ap)**2).sum(1))/.055**2)*(trunk>.5),320,.6);q=np.exp(-(((P-ap)**2).sum(1))/.05**2)*(trunk>.5);P[:,1]-=.027*q*np.exp(-np.maximum(z-ap[2],0)*9);lap((((P-ap)[:,[0,2]]**2).sum(1)<.034**2)*(trunk>.5)*(P[:,1]<-.02)*1.,240,.6);P[:,1]-=.021*np.exp(-(((P-ap)[:,[0,2]])**2).sum(1)/.05**2)*(trunk>.5)*(P[:,1]<-.02)
  lap(ss(.5,.9,trunk)*ss(1.10,1.14,z)*ss(1.32,1.27,z)*(y<-.03),26,.5)
N=nrm()
A=lambda *b:sum(w[:,keep.index(k+s)] for k in b for s in('.L','.R'))
arm=A('upperarm01');J={k:head[k]-np.array([0,0,DZ]) for k in keep if k in head}
for s in('.L','.R'):J['toe'+s]=head['toe2-1'+s]-np.array([0,0,DZ])
def along(a,b):
    out=np.zeros(n)
    for s,sg in(('.L',1),('.R',-1)):
        d=J[b+s]-J[a+s];t=((P-J[a+s])@d)/(d@d);out=np.where(P[:,0]*sg>0,t,out)
    return out
ta=along('upperarm01','lowerarm01');tl=along('upperleg01','lowerleg01');tc=along('lowerleg01','foot')
thigh=A('upperleg01');sh=A('lowerleg01');delt=np.zeros(n)
H=J['head'][2];nip=J['spine02'][2]
print({k:np.round(v,3).tolist() for k,v in J.items() if 'finger' not in k and '.R' not in k})
bk=ss(.0,.5,N[:,1]);fr=ss(-.05,.45,-N[:,1])
zc=J['clavicle.L'][2];zh=J['upperleg01.L'][2]
M=[('glutes',bk*ss(zh-.075,zh-.02,z)*ss(zh+.13,zh+.06,z)*ss(.0,.03,x)*(1-arm)),
('quads',np.maximum(fr,ss(.3,.8,np.abs(N[:,0]))*.5*(y<0))*ss(.06,.2,tl)*ss(.96,.84,tl)*ss(.4,.7,thigh)),
('hamstrings',bk*ss(.13,.28,tl)*ss(.97,.84,tl)*ss(.4,.7,thigh)),
('calves',ss(-.05,.4,N[:,1])*ss(.03,.16,tc)*ss(.68,.48,tc)*ss(.4,.7,sh)),
('back',bk*ss(zh+.18,zh+.26,z)*ss(zc+.015,zc-.05,z)*ss(.5,.8,trunk+A('shoulder01','clavicle'))),
('chest',fr*ss(zc-.215,zc-.16,z)*ss(zc-.02,zc-.06,z)*ss(.5,.85,trunk+A('clavicle','shoulder01'))),
('shoulders',ss(-.16,-.02,ta)*ss(.46,.26,ta)*ss(.35,.7,arm+A('shoulder01'))),
('biceps',fr*ss(.28,.42,ta)*ss(.98,.84,ta)*ss(.4,.7,arm)),
('triceps',ss(-.1,.35,N[:,1])*ss(.25,.42,ta)*ss(.98,.86,ta)*ss(.4,.7,arm))]
MM=np.stack([np.clip(m,0,1) for _,m in M],1)
top=np.argsort(-w,1)[:,:4];tw=np.take_along_axis(w,top,1);tw/=tw.sum(1,keepdims=True)
# four sided faces also keep the mesh smooth: subdivide once so outlines are round on a phone
def subdiv(faces,P,w,MM):
    E={};fp=[];nf=[];nv=n
    fc=[P[[mp[i] for i in f]].mean(0) for f in faces];ef={}
    for k,f in enumerate(faces):
        q=[mp[i] for i in f]
        for a,b in zip(q,q[1:]+q[:1]):ef.setdefault((min(a,b),max(a,b)),[]).append(k)
    ek=list(ef);eid={e:n+i for i,e in enumerate(ek)}
    EP=np.array([(P[a]+P[b]+fc[ef[(a,b)][0]]+fc[ef[(a,b)][1]])/4 if len(ef[(a,b)])==2 else (P[a]+P[b])/2 for a,b in ek])
    vf=[[] for _ in range(n)]
    for k,f in enumerate(faces):
        for i in f:vf[mp[i]].append(k)
    VP=P.copy()
    bd=set(i for e in ek if len(ef[e])==1 for i in e)
    for v in range(n):
        if v in bd:continue
        m=len(vf[v]);Fm=np.mean([fc[k] for k in vf[v]],0);R=np.mean([(P[v]+P[u])/2 for u in nb[v]],0);VP[v]=(Fm+2*R+(m-3)*P[v])/m
    base=n+len(ek);FP=np.array(fc)
    ew=np.array([(w[a]+w[b])/2 for a,b in ek]);em=np.array([(MM[a]+MM[b])/2 for a,b in ek])
    Fw=np.array([w[[mp[i] for i in f]].mean(0) for f in faces]);Fm=np.array([MM[[mp[i] for i in f]].mean(0) for f in faces]);t=[]
    for k,f in enumerate(faces):
        q=[mp[i] for i in f];c=base+k;L=len(q)
        for j in range(L):
            a=q[j];b=q[(j+1)%L];d=q[j-1];e1=eid[(min(a,b),max(a,b))];e0=eid[(min(a,d),max(a,d))];t+=[[a,e1,c],[a,c,e0]]
    return np.vstack([VP,EP,FP]),np.vstack([w,ew,Fw]),np.vstack([MM,em,Fm]),np.array(t)
if '1' in os.environ.get('SUB','1'):P,w,MM,tri=subdiv(faces,P,w,MM);n=len(P)

# trainers: lofted shoes, the bare foot underneath is cut away
kf=[t for t in tri.tolist() if P[t][:,2].max()>.078 or fw[t].max()<.5] if len(P)==len(fw) else tri.tolist()
used=sorted({i for t in kf for i in t});r=np.full(len(P),-1);r[used]=range(len(used));P=P[used];w=w[used];MM=MM[used];tri=r[np.array(kf)]
sx=1.0 if sex=='f' else 1.09
# y from heel to toe: (y, half width, top height, centre shift)
SEC=[(.075,.004,.050,0),(.072,.022,.070,0),(.058,.033,.092,0),(.030,.0375,.100,0),(-.005,.038,.100,0),(-.035,.039,.090,.001),(-.065,.042,.076,.002),(-.095,.046,.064,.003),(-.125,.048,.054,.003),(-.150,.046,.047,.001),(-.172,.038,.041,-.002),(-.186,.024,.034,-.004),(-.192,.004,.026,-.005)]
K=28
for s_,sg in(('.L',1),('.R',-1)):
    cx=J['foot'+s_][0];cy=J['foot'+s_][1];b0=len(P);pts=[];ws=[]
    for y,hw,h,dx in SEC:
        for k in range(K):
            a=2*np.pi*k/K;c,s2=np.cos(a),np.sin(a);e=lambda v,p:np.sign(v)*abs(v)**p
            X=e(c,.62)*hw*sx;zz=h*.5+e(s2,.55 if s2<0 else .8)*h*.5
            X*=1.06 if zz<.024 else 1-.16*max(0,(zz-.03)/h)
            pts.append([cx+sg*(X+dx),cy+.012+y*sx,max(zz,0)])
            t=float(np.clip((-.085-y)/.04,0,1));q=np.zeros(len(keep));q[keep.index('foot'+s_)]=1-t;q[keep.index('toe'+s_)]=t;ws.append(q)
    t=[]
    for i in range(len(SEC)-1):
        for k in range(K):
            a,b,c,d=b0+i*K+k,b0+i*K+(k+1)%K,b0+(i+1)*K+(k+1)%K,b0+(i+1)*K+k;t+=[[a,b,c],[a,c,d]] if sg>0 else [[a,c,b],[a,d,c]]
    for i,f in((0,1),(len(SEC)-1,-1)):
        for k in range(1,K-1):q=[b0+i*K,b0+i*K+k,b0+i*K+k+1];t.append(q if f*sg<0 else q[::-1])
    P=np.vstack([P,pts]);w=np.vstack([w,ws]);MM=np.vstack([MM,np.zeros((len(pts),MM.shape[1]))]);tri=np.vstack([tri,t])
P0=P[tri[-1]];n=len(P);N=nrm();cs=np.array([J['foot.L'][0],J['foot.L'][1]-.03,.045]);kk=np.where((P[:,0]>0)&(P[:,2]<.04))[0]
print('shoe normals out',np.mean(np.sum(N[kk]*(P[kk]-cs),1)>0))
top=np.argsort(-w,1)[:,:4];tw=np.take_along_axis(w,top,1);tw/=tw.sum(1,keepdims=True)
import struct
lo,hi=P.min(0),P.max(0);q=np.round((P-lo)/(hi-lo)*65535).astype('<u2');nq=np.round(N*127).astype('i1')
tq=np.floor(tw*255).astype(int);tq[:,0]+=255-tq.sum(1)
meta=dict(n=n,t=len(tri),lo=lo.tolist(),hi=hi.tolist(),bones=keep,joint={k:np.round(v,5).tolist() for k,v in J.items()},muscles=[m[0] for m in M],
 tip={k+s:(tail[k+s]-np.array([0,0,DZ])).tolist() for k in('head','wrist') for s in(('.L','.R') if k!='head' else ('',))})
parts=[q.tobytes(),nq.tobytes(),top.astype('u1').tobytes(),tq.astype('u1').tobytes(),np.round(MM*255).astype('u1').tobytes()]
hd=json.dumps(meta,separators=(',',':')).encode();hd+=b' '*(-(len(hd)+4)%4)
b=struct.pack('<I',len(hd))+hd+tri.astype('<u2').tobytes()+b''.join(parts)
open(f'body-{sex}.bin','wb').write(b);print(sex,n,len(tri),len(b)//1024,'KB')
import gzip;print(len(gzip.compress(b))//1024,'KB gz')
