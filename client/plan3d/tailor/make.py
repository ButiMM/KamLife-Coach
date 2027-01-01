import sys;from tailor import *
def specs(sex,p):
    sh,th,kn=p['sh'],p['th'],p['kn'];H_=sh-th;L=th-kn;leg=lambda q:kn+q*L;at=lambda q:th+q*H_
    if sex=='f':
        tank=dict(off=.0055,neck=.07,df=.078,db=.06,strap=.108,arm=.1);sh_=dict(off=.0045,waist=at(.35),smooth=3.1,calm=16)
        return {'y':{'top':{**tank,'hem':at(.47)},'short':{**sh_,'hem':leg(.5)}},'m':{'top':{**tank,'hem':at(.27),'df':.066},'short':{**sh_,'hem':leg(.36)}},'o':{'top':dict(off=.007,neck=.07,df=.05,db=.03,drape=.2,strap=.12,arm=.095,hem=at(.16),smooth=2.3),'short':{**sh_,'hem':leg(.16)}}}
    tee=dict(off=.0075,neck=.078,df=.05,db=.012,drape=.10,smooth=2.4);sh_=dict(off=.0055,loose=.005,waist=at(.2),smooth=2.9,calm=14,even=8)
    return {'y':{'top':{**tee,'strap':.128,'arm':.115,'hem':at(.12)},'short':{**sh_,'hem':leg(.44)}},'m':{'top':{**tee,'strap':.138,'arm':.1,'hem':at(.1)},'short':{**sh_,'hem':leg(.33)}},'o':{'top':{**tee,'strap':.142,'arm':.095,'df':.04,'drape':.14,'hem':at(.06)},'short':{**sh_,'loose':.008,'hem':leg(.18)}}}
OUT=T3
d8=lambda A:np.diff(A.astype(int),axis=0,prepend=np.zeros((1,A.shape[1]),int))&255
def b8(A):return d8(A).astype('u1').T.tobytes()
def b16(A):
    D=np.diff(A.astype(int),axis=0,prepend=np.zeros((1,A.shape[1]),int));D=((D+32768)&65535)-32768;Z=np.where(D<0,-2*D-1,2*D).astype(int);Z=np.where(D<0,-2*D-1,2*D)&65535
    return b''.join((Z[:,c]>>8).astype('u1').tobytes()+(Z[:,c]&255).astype('u1').tobytes() for c in range(A.shape[1]))
def order(T,n):
    from scipy.sparse.csgraph import reverse_cuthill_mckee as rcm
    from scipy.sparse import csr_matrix
    E=np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]];M=csr_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(n,n));o=rcm(M,True);r=np.empty(n,int);r[o]=np.arange(n);T=r[T];return o,T[np.argsort(T.min(1))]
def js(path,name,meta,raw):
    z=gzip.compress(raw,9);s='(window.KLWEAR=window.KLWEAR||{})["%s"]={m:%s,b:"%s"};'%(name,json.dumps(meta),base64.b64encode(z).decode());open(OUT+path,'w').write(s);print(path,len(s)//1024,'KB')
def neck(p):
    # a mannequin's throat and collar are smooth, not hollow
    Q=p['Q'];O=p['O'];y=Q[:,1];sh=p['sh'];w=np.clip(O['neck']+O['body']*sm(sh-.05,sh-.01,y)*sm(.13,.06,np.abs(Q[:,0])),0,1)*sm(sh+.13,sh+.085,y);w=np.clip(soft(w[:,None],p['G'],8,1.),0,1);S=Q.copy();A=Q.copy()
    for _ in range(9):
        S=soft(A,p['G'],60,1.);N=unit(soft(normals(S,p['X']),p['G'],10,1.));up=np.clip(((S-A)*N).sum(1)+.0008,0,.03)[:,None];A=A+N*soft(up,p['G'],5,1.)*w
    A=A+w*(soft(A,p['G'],8,1.)-A)*.8;p['calm']=A;k=p['key'];n2=normals(A,p['X']);p['Nn']=unit(p['Nn']*(1-w[k])+n2[k]*w[k])
def bodyfile(s,p):
    k=p['key'];O=p['O'];mask=soft(np.clip(1-O.get('head',0)-O.get('hand',0)-O.get('foot',0)*1.-.4*O.get('neck',0),0,1)[:,None],p['G'],12,1.)
    F={**p['F'],'soft':p['soft']*mask,'look':p['calm']-p['b']['P'][p['first']]};mx={a:float(np.abs(v).max()) for a,v in F.items()};raw=b''.join(b8(np.round(v[k]/mx[a]*127).astype(int)) for a,v in F.items())+b8(np.round(p['Nn']*127).astype(int));js(f'fat-{s}.js','fat'+s,{'n':len(k),'k':list(mx),'m':list(mx.values())},raw)
def kitfile(s,a,p,g):
    a_,b_=g['short'],g['top'];nb=b_['nV'];d,i=cKDTree(b_['V'][:nb]).query(a_['V'],4);cov=(d[:,0]<.045)&(((b_['V'][i]-a_['V'][:,None])*b_['N'][i]).sum(2).mean(1)>0)&(b_['edge'][i].min(1)>.02)&(a_['V'][:,1]>b_['V'][:nb,1].min()+.024);a_=dict(a_,T=a_['T'][~cov[a_['T']].all(1)]);u,inv=np.unique(a_['T'],return_inverse=True);a_=dict(a_,V=a_['V'][u],N=a_['N'][u],W=a_['W'][u],GW=a_['GW'][u],M={k:v[u] for k,v in a_['M'].items()},T=inv.reshape(-1,3),nV=int((u<a_['nV']).sum()),edge=np.where(cov[u],.06,a_['edge'][u]))
    parts=[a_,b_];V=[];T=[];c=0
    for q in parts:T.append(q['T']+c);c+=len(q['V'])
    cat=lambda f:np.concatenate([f(q) for q in parts]);V=cat(lambda q:q['V']);T=np.concatenate(T);o,T=order(T,len(V));N=cat(lambda q:q['N'])[o];E=cat(lambda q:q['edge'])[o];K=np.repeat([0,1],[len(q['V']) for q in parts])[o];I,W=top4(cat(lambda q:q['W'])[o]);GW=cat(lambda q:q['GW'])[o];G3,_=top4(GW,3);w3=np.round(np.clip(np.take_along_axis(GW,G3,1),0,1)*255).astype(int);V=V[o]
    lo,hi=V.min(0),V.max(0);mx={k:float(max(np.abs(q['M'][k]).max() for q in parts)) for k in('a','b','belly','hips','fit')}
    # the body the cloth hides
    hid=np.zeros(len(p['Q']),bool)
    for q in parts:
        nV=q['nV'];d,i=cKDTree(q['V'][:nV]).query(p['Q'],4);ins=((q['V'][i]-p['Q'][:,None])*q['N'][i]).sum(2).mean(1);far=q['edge'][i].min(1)>.013;arm_=p['O']['arm']+p['O']['fore']+p['O']['hand'];hid|=(d[:,0]<.085)&far&(ins>-.06)&((arm_<.35)|((d[:,0]<.03)&(ins>-.01)&(q['W'][i[:,0]][:,[k for k,x in enumerate(p['b']['names']) if PART(x)=='arm']].sum(1)>.35)))&~((p['Q'][:,1]<q['V'][:,1].min()+.012))
    if (p['O']['arm']+p['O']['fore']+p['O']['hand']).max()>0 and not any('sleeve' in str(0) for _ in [0]):pass
    h=np.packbits(hid[p['key']],bitorder='little')
    raw=b16(np.round((V-lo)/(hi-lo)*65535).astype(int))+b16(T.reshape(-1,1))+b8(I)+b8(W)+b8(np.round(N*127).astype(int))+b8(G3)+b8(w3)+b8(np.c_[np.round(np.clip(E/.06,0,1)*255).astype(int),K*255])+b''.join(b8(np.round(cat(lambda q:q['M'][k])[o]/mx[k]*127).astype(int)) for k in mx)+h.tobytes()
    js(f'wear-{s}{a}.js',s+a,{'n':len(V),'t':len(T),'lo':lo.tolist(),'hi':hi.tolist(),'m':list(mx.values()),'hid':int(hid.sum())},raw)
if __name__=='__main__':
    import pickle,os,shutil
    if not os.path.exists('old-fat-f.js'):[shutil.copy(OUT+f'fat-{s}.js',f'old-fat-{s}.js') for s in 'fm']
    if len(sys.argv)>2:
        for s in sys.argv[1]:
            p,A=pickle.load(open(f'{s}.pkl','rb'));neck(p);bodyfile(s,p);[kitfile(s,a,p,g) for a,g in A.items()]
        sys.exit()
    for s in (sys.argv[1] if len(sys.argv)>1 else 'fm'):
        p=prep(s);neck(p);bodyfile(s,p);A={}
        for a,sp in specs(s,p).items():
            g={'short':garment(p,'short',sp['short'])};g['top']=garment(p,'top',sp['top'],g['short']);kitfile(s,a,p,g);A[a]=g
        pickle.dump((p,A),open(f'{s}.pkl','wb'))
