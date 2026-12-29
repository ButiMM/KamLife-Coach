import json,numpy as np,base64,gzip,sys
from scipy.spatial import cKDTree
G=['none','quads','glutes','hamstrings','calves','adductors','chest','shoulders','biceps','triceps','back','traps','abs','forearms','hipflex','shins','bone','tendon','shell','itb']
MAP=[('glutes','glutes'),('quads','quads'),('hamstrings','hamstrings'),('calves','calves'),('adductors','adductors'),('chest','chest'),('shoulders','shoulders'),('biceps','biceps'),('triceps','triceps'),('lats','back'),('upper_back','back'),('rotator_cuff','back'),('lower_back','back'),('traps','traps'),('abs','abs'),('obliques','abs'),('serratus','abs'),('forearm_flexors','forearms'),('forearm_extensors','forearms'),('hip_abductors','glutes'),('hip_flexors','hipflex'),('shins','shins'),('peroneals','shins'),('deep_calf','calves')]
def run(sex):
    p='/home/claude/hmr/%s/human-muscle-rig-%s-1.2.0/human-muscle-rig%s.json'%(sex,sex,'.female' if sex=='female' else '')
    m=json.load(open(p));z=np.load(f'sc_{sex}.npz');V=z['V'];N=z['N'];X=z['X'];I=z['I'];W=z['W'];S=np.clip(z['S'],0,1);CW=z['CW']
    st={s['id']:s for s in m['structures']};gs={g['id']:g['structures'] for g in m['groups']};sg={}
    for a,b in MAP:
        for s in gs[a]:sg.setdefault(s,G.index(b))
    cell=np.zeros(512,int);nm={}
    for i,s in st.items():
        g=sg.get(i)
        if g is None:g={'bones':16,'connective':17,'shell':18}.get(s['layer'],0)
        cell[s['cell']]=g;nm[s['cell']]=i
    for i,x in st.items():
        if i.startswith('iliotibial'):cell[x['cell']]=G.index('itb')
    for q in m['patches']:cell[q['cell']]=sg.get(q['covering'],cell[st[q['covering']]['cell']] if q['covering'] in st else 0)
    GW=np.stack([CW[:,cell==k].sum(1) for k in range(len(G))],1);t0=cKDTree(V);nb0=t0.query_ball_point(V,.013);g=GW.argmax(1)
    # soft shape: averaged directions, so the surface swells as one and never tears
    t=cKDTree(V);ne=t.query_ball_point(V,.018);SN=np.array([N[a].mean(0) for a in ne]);SN/=np.linalg.norm(SN,axis=1,keepdims=True)+1e-9
    ax=np.abs(V[:,0]);P=np.stack([ax,V[:,1],V[:,2]],1)
    def bump(c,rad,a):
        d=(P-np.array(c))/np.array(rad);return a*np.exp(-(d**2).sum(1))
    arm=ax>.19 if sex=='female' else ax>.2
    if sex=='female':
        h=bump((.075,.745,-.02),(.085,.085,.075),.020)+bump((.14,.72,.05),(.06,.12,.09),.012)+bump((.09,.56,.08),(.09,.17,.1),.006)+bump((.075,1.135,.185),(.050,.048,.05),.020);h=np.where(arm,0,h)
    else:h=np.where(arm,0,bump((.08,1.27,.2),(.08,.06,.06),.006)+bump((.09,.8,-.02),(.08,.08,.07),.008))
    if sex=='female':
        h=h+np.where(arm,0,bump((.075,.24,.03),(.06,.10,.06),.008)+bump((.065,.1,.07),(.06,.12,.07),.004)+bump((.09,.5,.12),(.08,.17,.07),.004))+np.where(arm,.0025,0)*(V[:,1]>.80)
    # soft borders: each point knows its own muscle and the neighbour's, so heat fades instead of stopping on a jagged edge
    so=np.argsort(-GW,1)[:,:3];g=so[:,0];tw3=np.take_along_axis(GW,so,1);cut=np.sort(GW,1)[:,::-1][:,3:4];tw3=np.clip(tw3-cut,0,None);tw3/=tw3.sum(1,keepdims=True)+1e-9
    hard=GW[:,16]+GW[:,17]
    # nothing may bulge where two bodies parts touch
    def fn(V):
        f=np.cross(V[X[:,1]]-V[X[:,0]],V[X[:,2]]-V[X[:,0]]);o=np.zeros_like(V)
        for k in range(3):np.add.at(o,X[:,k],f)
        return o/(np.linalg.norm(o,axis=1,keepdims=True)+1e-12)
    a=fn(V);V=V+SN*h[:,None];b=fn(V);N=N+(b-a);N/=np.linalg.norm(N,axis=1,keepdims=True)
    # neighbours next to neighbours: the file packs far smaller
    c=V[X].mean(1);q=((c-c.min(0))/(c.max(0)-c.min(0))*1023).astype(np.int64);mo=np.zeros(len(X),np.int64)
    for i in range(10):
        for k in range(3):mo|=((q[:,k]>>i)&1)<<(3*i+k)
    X=X[np.argsort(mo)];_,fi=np.unique(X.ravel(),return_index=True);od=X.ravel()[np.sort(fi)];rk=np.empty(len(V),int);rk[od]=np.arange(len(V));X=rk[X]
    V,N,SN,I,W,S,so,tw3,hard,g=(z_[od] for z_ in(V,N,SN,I,W,S,so,tw3,hard,g))
    lo=V.min(0);hi=V.max(0);n=len(V);W=W/W.sum(1,keepdims=True);w=np.round(W*255).astype(int);w[:,0]+=255-w.sum(1)
    def d16(a):
        a=a.astype(np.int64);d=np.diff(a,axis=0,prepend=a[:1]*0)&65535;d=np.where(d>32767,d-65536,d);z=np.where(d<0,-2*d-1,2*d).astype(np.uint16).T.ravel();return (z>>8).astype('u1').tobytes()+(z&255).astype('u1').tobytes()
    d8=lambda a:((np.diff(a.astype(np.int64),axis=0,prepend=a[:1].astype(np.int64)*0))&255).astype('u1').T.tobytes()
    sq=lambda q:np.round(q*127).astype(int)&255
    buf=[d16(np.round((V-lo)/(hi-lo)*65535)),d16(X.reshape(-1,1)),d8(I),d8(w),d8(sq(N)),d8(sq(SN)),d8(so),d8(np.round(tw3*255)),d8(np.round(np.stack([S,hard],1)*255))]
    raw=b''.join(buf);z=gzip.compress(raw,9)
    keep=['name','parent','position','dof','ease','keeps','driven']
    J=[{k:j[k] for k in keep if k in j} for j in m['joints']]
    meta=dict(n=n,t=len(X),lo=lo.tolist(),hi=hi.tolist(),groups=G,meta=dict(joints=J,drivers=m['drivers']))
    js='window.KLBODY=window.KLBODY||{};KLBODY.%s={m:%s,b:"%s"};'%(sex[0],json.dumps(meta,separators=(',',':')),base64.b64encode(z).decode())
    open(f'out/body-{sex[0]}.js','w').write(js);print(sex,n,len(X),len(raw),len(z),len(js),lo,hi,np.bincount(g))
for s in('female','male'):run(s)
