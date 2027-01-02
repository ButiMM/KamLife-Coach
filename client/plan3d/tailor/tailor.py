import sys,re,json,gzip,base64,numpy as np
from body import *
from scipy.spatial import cKDTree
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter,binary_fill_holes,map_coordinates,label
from scipy.sparse import coo_matrix,diags
from skimage.measure import marching_cubes
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
bell=lambda x,c,w:np.exp(-((x-c)/w)**2)
unit=lambda a:a/np.maximum(1e-9,np.linalg.norm(a,axis=1,keepdims=True))
def normals(P,X):
    f=np.cross(P[X[:,1]]-P[X[:,0]],P[X[:,2]]-P[X[:,0]]);N=np.zeros_like(P)
    for k in range(3): np.add.at(N,X[:,k],f)
    return unit(N)
def graph(X,n):
    E=np.unique(np.sort(np.r_[X[:,[0,1]],X[:,[1,2]],X[:,[2,0]]],1),axis=0);E=E[E[:,0]!=E[:,1]];M=coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(n,n)).tocsr();return diags(1/np.maximum(1,np.asarray(M.sum(1)).ravel()))@M
def soft(A,G,k,w=.75):
    for _ in range(k):A=(1-w)*A+w*(G@A)
    return A
PART=lambda x:'head' if re.search('head|neck_02',x) else 'neck' if 'neck' in x else 'arm' if re.search('upper_arm|biceps|triceps_arm|coracobrach',x) else 'fore' if re.search('forearm|radius',x) else 'hand' if re.search('hand|index|middle|ring|little|thumb',x) else 'leg' if 'thigh' in x else 'calf' if 'shin' in x else 'foot' if re.search('foot|toes',x) else 'body'
def prep(sex):
    b=load(sex);P=b['P'];key=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1].ravel();n=key.max()+1;first=np.zeros(n,int);first[key]=np.arange(len(key));Q=P[first];X=key[b['X']];X=X[(X[:,0]!=X[:,1])&(X[:,1]!=X[:,2])&(X[:,0]!=X[:,2])];G=graph(X,n)
    nm=b['names'];nj=len(nm);W=np.zeros((n,nj));np.add.at(W,(np.repeat(np.arange(n),4),b['I'][first].ravel()),b['W'][first].ravel());part={}
    for j,x in enumerate(nm):part.setdefault(PART(x),[]).append(j)
    O={k:W[:,v].sum(1) for k,v in part.items()}
    J=b['J'];sh,th,kn=J['upper_arm_l'][1],J['thigh_l'][1],J['shin_l'][1]
    S=soft(Q,G,26,1.);N=unit(soft(normals(S,X),G,14,1.))
    x=np.abs(Q[:,0]);u=(Q[:,1]-th)/(sh-th);nz=N[:,2];bd=O['body'];arm=O['arm'];leg=O['leg']
    if sex=='f':look=bd*(.021*bell(u,.7,.115)*bell(x,.07,.05)*sm(-.1,.6,nz)-.008*bell(u,.36,.16)*sm(.2,.9,1-np.abs(nz)))+(bd+leg)*.013*bell(u,-.06,.17)*sm(.05,.8,1-np.maximum(0,nz))
    else:look=bd*(.008*bell(u,.78,.16)*sm(-.2,.5,nz)+.009*bell(u,.8,.2)*sm(.3,.9,1-np.abs(nz)))+arm*.007*bell(u,.9,.3)
    Qn=Q+N*soft(look[:,None],G,8,1.)
    N0=b['N'];dn=normals(Qn,X)-normals(Q,X);Nn=unit(N0+dn[key])
    F={k:v[first] for k,v in fat(sex,len(P)).items()}
    return dict(b=b,key=key,first=first,Q=Qn,X=X,G=G,W=W,O=O,J=J,sh=sh,th=th,kn=kn,F=F,Nn=Nn,N=normals(Qn,X),soft=soft(Qn,G,22,1.)-Qn)
H=.007
def field(Q,N,lo,dim,close,sel):
    # which space is inside the whole body, then only the part this piece covers
    g=np.stack(np.meshgrid(*[lo[i]+np.arange(dim[i])*H for i in range(3)],indexing='ij'),-1).reshape(-1,3);d,i=TREE(Q).query(g,6)
    w=1/(d+.002)**2;s=(w*((g[:,None]-Q[i])*N[i]).sum(2)).sum(1)/w.sum(1);occ=binary_fill_holes(((s<0)&(d[:,0]<.14)).reshape(dim));shell=(d[:,0]<.0075).reshape(dim)|occ;solid=np.stack([binary_fill_holes(shell[:,k,:]) for k in range(dim[1])],1);solid=edt(solid)*H>.0115;occ|=solid;occ&=(w*sel[i]).sum(1).reshape(dim)/w.sum(1).reshape(dim)>.5;l,c=label(occ)
    if c>1:occ=l==1+np.argmax(np.bincount(l.ravel())[1:])
    near=(np.abs(s)<.012)&~(solid.ravel()&(s>0))&((w*sel[i]).sum(1)/w.sum(1)>.98)&(d[:,0]<.016);sd=np.where(occ,.5*H-edt(occ)*H,edt(~occ)*H-.5*H);sd=np.where(near.reshape(dim),s.reshape(dim),sd)
    if close:dil=sd<close;sd=np.where(dil,.5*H-edt(dil)*H,edt(~dil)*H-.5*H)+close
    return sd
_t={}
def TREE(Q):
    if id(Q) not in _t:_t[id(Q)]=cKDTree(Q)
    return _t[id(Q)]
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def clip(V,T,f):
    # cut the cloth on an exact line, never on the grid
    V=list(V);f=list(f);cut={};out=[]
    def mid(a,b):
        k=(min(a,b),max(a,b))
        if k not in cut:t=f[a]/(f[a]-f[b]);cut[k]=len(V);V.append(V[a]+(V[b]-V[a])*t);f.append(0.)
        return cut[k]
    for t in T:
        s=[f[i]>0 for i in t];c=sum(s)
        if c==3:out.append(t)
        elif c==1:
            k=s.index(True);a,b,d=t[k],t[(k+1)%3],t[(k+2)%3];out.append((a,mid(a,b),mid(a,d)))
        elif c==2:
            k=s.index(False);a,b,d=t[k],t[(k+1)%3],t[(k+2)%3];p,q=mid(a,b),mid(a,d);out+=[(p,b,d),(p,d,q)]
    V=np.array(V);T=np.array(out);u,inv=np.unique(T,return_inverse=True);return V[u],inv.reshape(-1,3),np.array(f)[u]
def weld(V,T,eps=8e-4):
    k=np.unique(np.round(V/eps).astype(int),axis=0,return_inverse=True)[1].ravel();n=k.max()+1;c=np.bincount(k,minlength=n)[:,None];A=np.stack([np.bincount(k,V[:,i],n) for i in range(3)],1)/c;T=k[T];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])];return A,T
def border(T):
    E=np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]];k=np.sort(E,1);_,i,c=np.unique(k,axis=0,return_index=True,return_counts=True);return E[i[c==1]]
def garment(p,kind,spec,under=None):
    Q,N,O,sh,th,kn=p['Q'],p['N'],p['O'],p['sh'],p['th'],p['kn'];Hh=sh-th
    armw=O['arm']+O['fore']+O['hand'];legw=O['leg']+O['calf']+O['foot']
    if kind=='top':
        sel=(armw<.5);lo=np.array([-.3,th-.06,-.12]);hi=np.array([.3,sh+.13,.33])
    else:sel=(armw<.3);lo=np.array([-.3,kn-.02,-.12]);hi=np.array([.3,th+.5*Hh,.33])
    dim=np.ceil((hi-lo)/H).astype(int);ys=(lo[1]+np.arange(dim[1])*H)[None,:,None];xs=(lo[0]+np.arange(dim[0])*H)[:,None,None];sg=spec.get('smooth',2.)*.005/H
    if kind=='top':
        sd=field(Q,N,lo,dim,.03,sel);sd=gaussian_filter(sd,sg)-spec['off']
        if spec.get('drape'):
            # a loose vest hangs from the chest: below it never goes in further than the chest does
            d=spec['drape'];yc=sh-.1
            k0=int((yc-lo[1])/H);acc=sd[:,k0,:].copy()
            for k in range(k0-1,-1,-1):
                acc=np.minimum(acc+H*d,sd[:,k,:]);sd[:,k,:]=smin(sd[:,k,:],acc,.012)
            sd=gaussian_filter(sd,1.15)
        armF=None
        if spec.get('sleeve'):
            TF=sd.copy()
            for x in(1,-1):
                a=(armw>.25)&(Q[:,0]*x>0);s2=gaussian_filter(field(Q,N,lo,dim,.02,a),1.15)-spec['off']-spec.get('loose',0)*.35*sm(sh,sh-.14,ys)+1.*np.clip(sh-spec['sleeve']-.008-ys,0,1);armF=s2 if armF is None else np.minimum(armF,s2);sd=smin(sd,s2,.03)
    else:
        yc=Q[(np.abs(Q[:,0])<.012)&sel&(legw<.97),1].min();print('crotch',round(yc,3))
        al=field(Q,N,lo,dim,.028,sel);res=None
        for x in(1,-1):
            a=sel&(Q[:,0]*x>-.002);hs=field(Q,N,lo,dim,0,a)
            s=gaussian_filter(hs,sg)-spec['off']-spec.get('loose',0)*sm(yc+.13,yc-.12,ys);s=np.where(ys<yc-.004,np.maximum(s,.0062-xs*x),s);res=s if res is None else smin(res,s,.004)
        m=sm(yc-.006,yc+.035,ys);al=gaussian_filter(al,sg)-spec['off']-spec.get('loose',0)*sm(yc+.13,yc-.12,ys);sd=np.where(m>0,np.minimum(res,al+.05*(1-m)),res)
    sd=gaussian_filter(sd,.65);V,T,_,_=marching_cubes(sd,0,spacing=(H,)*3);V=V+lo;T=T.astype(int)
    l=np.arange(len(V));V,T=weld(V,T);G=graph(T,len(V));V=V+0;V=.4*V+.6*soft(V,G,3,.5)
    NN=normals(V,T);c=V.mean(0);
    if (NN*unit(V-c)).sum()<0:T=T[:,::-1];NN=-NN
    x,y,z=np.abs(V[:,0]),V[:,1],V[:,2];front=sm(-.35,.35,NN[:,2])
    if kind=='top':
        r=x/spec['neck'];deep=spec['df']*front+spec['db']*(1-front);neck=(sh-deep+(deep+.07)*np.clip(r,0,2)**spec.get('round',3.2))-y
        if spec.get('sleeve'):co=((V-lo)/H).T;af=sm(-.004,.012,map_coordinates(TF,co,order=1)-map_coordinates(armF,co,order=1));side=(y-(sh-spec['sleeve']))+.5*sm(.97,.8,af)
        else:
            t=np.clip((sh-.012-y)/spec['arm'],0,1);side=(spec['strap']+(.3-spec['strap'])*t**2.6)-x
        f=np.minimum(np.minimum(neck,side),y-spec['hem'])
    else:
        rise=spec['waist']+.012*(1-front);f=np.minimum(rise-y,y-spec['hem'])
    g=np.clip(f,-.08,.08)
    V,T,f=clip(V,T,g);V,T2=weld(V,T,5e-4);T=T2
    lab=np.arange(len(V));G=graph(T,len(V))
    from scipy.sparse.csgraph import connected_components
    c,l=connected_components(G+G.T);big=np.bincount(l).argmax();T=T[l[T[:,0]]==big];u,inv=np.unique(T,return_inverse=True);V=V[u];T=inv.reshape(-1,3)
    # even out the cut edge, then measure how far every point is from it
    B=border(T);bi=np.unique(B);nb={}
    for a,b_ in B:nb.setdefault(a,[]).append(b_);nb.setdefault(b_,[]).append(a)
    for _ in range(12):
        A=V.copy()
        for i in bi:
            if len(nb[i])==2:A[i]=.5*V[i]+.25*(V[nb[i][0]]+V[nb[i][1]])
        V=A
    G=graph(T,len(V));keep=V[bi].copy()
    for _ in range(spec.get('calm',6)):V=.5*V+.5*(G@V);V[bi]=keep
    # never inside the body, and the top always over the shorts
    de,_=cKDTree(V[bi]).query(V);rim=sm(.035,.018,de)
    for r in range(4):
        NN=normals(V,T);push=np.zeros(len(V))
        for A_,B_,gap,lim in [(Q,N,.0022,rim)]+([(under['V'][:under['nV']],under['N'][:under['nV']],.003,np.ones(len(V)))] if under else []):
            d_,i_=TREE(Q).query(V,6) if A_ is Q else cKDTree(A_).query(V,6);k=(B_[i_]*NN[:,None]).sum(2)>.5;w_=k/(d_+.001)**2+1e-12;e=(w_*((V[:,None]-A_[i_])*B_[i_]).sum(2)).sum(1)/w_.sum(1);push=np.maximum(push,np.where(k.any(1)&(d_[:,0]<.02),np.clip(gap-e,0,.008)*lim,0))
        V=V+NN*np.maximum(soft(push[:,None],G,10,.9)[:,0]*1.25,.5*soft(push[:,None],G,2,.9)[:,0])[:,None]
    NN=normals(V,T);d,_=cKDTree(V[bi]).query(V);edge=np.minimum(d,.06)
    # the fold at the edge: real thickness
    m={i:len(V)+k for k,i in enumerate(bi)};IN=V[bi]-NN[bi]*.0045;V2=np.r_[V,V[bi],IN];nV=len(V);nb_=len(bi);o={i:nV+k for k,i in enumerate(bi)};q={i:nV+nb_+k for k,i in enumerate(bi)}
    R=np.array([t for a,b_ in B for t in((o[b_],o[a],q[a]),(o[b_],q[a],q[b_]))]);Tt=np.r_[T,R];edge2=np.r_[edge,np.zeros(2*nb_)]
    N2=normals(V2,Tt);N2[:nV]=NN;src=np.r_[np.arange(nV),bi,bi]
    # how it moves: like the body right under it, evened out so it never pinches
    ok=(armw<.5) if not spec.get('sleeve') else np.ones(len(Q),bool)
    if kind=='short':ok=armw<.3
    idx=np.where(ok)[0];D,i=cKDTree(Q[idx]).query(V,14);i=idx[i];cs=np.clip((N[i]*NN[:,None]).sum(2),0,1)+.02
    same=np.where(np.sign(Q[i,0])*np.sign(V[:,None,0])<0,np.where(np.abs(V[:,None,0])<.0035,1,.01),1);w=cs*same/(D+.004)**2;w/=w.sum(1,keepdims=True)
    mix=lambda A:(A[i]*w.reshape(w.shape+(1,)*(A.ndim-1))).sum(1)
    W=soft(mix(p['W']),G,spec.get('even',14),.8);M={k:soft(mix(v),G,10,.8) for k,v in p['F'].items()}
    b=p['b'];g3=b['g3'][p['first']];w3=b['w3'][p['first']]/255.;ng=len(b['m']['groups']);GW=np.zeros((len(Q),ng));np.add.at(GW,(np.repeat(np.arange(len(Q)),3),g3.ravel()),w3.ravel())
    for k in('bone','tendon','shell','none'):GW[:,b['m']['groups'].index(k)]=0
    GW=soft(mix(GW),G,16,.8)
    print(kind,len(V2),'points',len(Tt),'tris')
    return dict(V=V2,T=Tt,N=N2,nV=nV,edge=edge2,W=W[src],M={k:v[src] for k,v in M.items()},GW=GW[src])
def top4(W,k=4):
    i=np.argsort(-W,1)[:,:k];w=np.take_along_axis(W,i,1);w/=np.maximum(1e-9,w.sum(1,keepdims=True));q=np.round(w*255).astype(int);q[:,0]+=255-q.sum(1);return i,q
