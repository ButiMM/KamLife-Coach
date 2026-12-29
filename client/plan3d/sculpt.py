import json,numpy as np,sys,time
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
import fast_simplification as fs
sex=sys.argv[1];TR=int(sys.argv[2]);t0=time.time()
def log(*a):print(round(time.time()-t0),*a,flush=True)
mp='/home/claude/hmr/%s/human-muscle-rig-%s-1.2.0/human-muscle-rig%s.json'%(sex,sex,'.female' if sex=='female' else '')
m=json.load(open(mp));JN=[j['name'] for j in m['joints']];JP={j['name']:np.array(j['position']) for j in m['joints']}
ext=np.array([n.split('_')[0] in('hand','index','middle','ring','little','thumb','foot','toes') for n in JN])
def raw(f):
    r=json.load(open(f));V=np.array(r['V']).reshape(-1,3);N=np.array(r['N']).reshape(-1,3);I=np.array(r['I']).reshape(-1,4);W=np.array(r['W']).reshape(-1,4);dom=I[np.arange(len(I)),W.argmax(1)]
    return dict(V=V,N=N,C=np.array(r['C']),S=np.clip(np.array(r['S']),0,1),I=I,W=W/W.sum(1,keepdims=True),X=np.array(r['X']).reshape(-1,3),e=ext[dom])
A=raw(f'raw_{sex}_full.json');B=raw(f'raw_{sex}.json')
A['X']=A['X'][~A['e'][A['X']].any(1)];B['X']=B['X'][B['e'][B['X']].any(1)]
off=len(A['V']);S={k:np.concatenate([A[k],B[k]]) for k in('V','N','C','S','I','W')};S['X']=np.concatenate([A['X'],B['X']+off]);used=np.zeros(len(S['V']),bool);used[S['X'].ravel()]=1
rng=np.random.default_rng(1)
def sample(X,dens):
    a,b,c=(S['V'][X[:,k]] for k in range(3));ar=.5*np.linalg.norm(np.cross(b-a,c-a),axis=1);n=np.maximum(1,np.ceil(ar*dens)).astype(int);i=np.repeat(np.arange(len(X)),n);u=rng.random((len(i),2));f=u.sum(1)>1;u[f]=1-u[f];return np.concatenate([a[i]+(b[i]-a[i])*u[:,:1]+(c[i]-a[i])*u[:,1:],S['V'][np.unique(X)]])
def field(pts,lo,hi,h,r,block=None):
    n=np.ceil((hi-lo)/h).astype(int)+1;occ=np.zeros(n,bool);q=np.round((pts-lo)/h).astype(int);ok=((q>=0)&(q<n)).all(1);occ[tuple(q[ok].T)]=1
    band=nd.distance_transform_edt(~occ)*h<r+3*h;ix=np.argwhere(band);t=cKDTree(pts);d,_=t.query(lo+ix*h,workers=-1,distance_upper_bound=r+6*h);U=np.full(n,1.,np.float32);U[band]=np.minimum(d,1)
    if block is not None:
        g=np.stack(np.meshgrid(*[np.arange(a) for a in n],indexing='ij'),-1)*h+lo;U[block(g)]=0
    lab,_=nd.label(U>r);out=lab==lab[0,0,0];U2=np.where(nd.binary_dilation(out,iterations=2),U,0);v,_,_,_=marching_cubes(np.minimum(U2,r+4*h),r,spacing=(h,)*3);v=v+lo
    near=nd.distance_transform_edt(~occ)*h<r*1+4*h;ix=np.argwhere(near);d,_=cKDTree(v).query(lo+ix*h,workers=-1);sd=np.where(out[near],-d,d)-r;F=np.where(out,-9*h,9*h).astype(np.float32);F[near]=np.clip(sd,-9*h,9*h);return F
lo=S['V'][used].min(0)-.02;hi=S['V'][used].max(0)+.02;h=.0021
P=sample(S['X'],1.1e6);HP=sample(B['X']+off,14e6);log('samples',len(P));F=field(P,lo,hi,h,.0036);log('body',F.shape)
FB=F.copy();k=1. if sex=='female' else 1.085
def sb(a,c,r,s):return np.clip((r+s-np.abs(a-c))/s,0,1)
for sx in(1,-1):
    b0=np.array([.005,1.12*k,-.06]);b1=np.array([.17*k,1.36*k,.17]);
    if sx<0:b0[0],b1[0]=-b1[0],-b0[0]
    sel=((P>b0)&(P<b1)).all(1);r9=.022;pad=.03;f=field(P[((P>b0-pad)&(P<b1+pad)).all(1)],b0-2*pad,b1+2*pad,h*1.2,r9)
    i0=np.maximum(0,np.ceil((b0-lo)/h)).astype(int);i1=np.minimum(F.shape,np.floor((b1-lo)/h)).astype(int);g=np.stack(np.meshgrid(*[np.arange(a,b) for a,b in zip(i0,i1)],indexing='ij'),-1)*h+lo;val=nd.map_coordinates(f,((g-(b0-2*pad))/(h*1.2)).reshape(-1,3).T,order=1,mode='nearest').reshape(g.shape[:-1])
    w=sb(g[...,0],sx*.078*k,.045,.02)*sb(g[...,1],1.232*k,.035,.03)*sb(g[...,2],.055,.05,.03);w=w*w*(3-2*w);sl=tuple(slice(a,b) for a,b in zip(i0,i1));F[sl]=F[sl]*(1-w)+np.maximum(F[sl],val)*w
log('shoulders')
for side,x in(('l',1),('r',-1)):
    for nm,ax,c0,c1 in(('hand',JP['hand_'+side],-.02,.012),('foot',JP['foot_'+side],-.0,.03)):
        if nm=='hand':box=(np.array([ax[0]-.07,ax[1]-.17,ax[2]-.06]),np.array([ax[0]+.09,ax[1]+.05,ax[2]+.09]))
        else:box=(np.array([ax[0]-.07,lo[1],ax[2]-.12]),np.array([ax[0]+.09,ax[1]+.06,ax[2]+.17]))
        PP=np.concatenate([P,HP]);sel=((PP>box[0]-.004)&(PP<box[1]+.004)).all(1);hh=.0011;f=field(PP[sel],box[0],box[1],hh,.0011,lambda g:(nd.map_coordinates(FB,((g-lo)/h).reshape(-1,3).T,order=1,mode='nearest').reshape(g.shape[:-1])>np.where(ax[1]-g[...,1]<(.012 if nm=='hand' else .02),.0002,.0016))&(ax[1]-g[...,1]<(.045 if nm=='hand' else .045)))
        i0=np.maximum(0,np.ceil((box[0]-lo)/h)).astype(int);i1=np.minimum(F.shape,np.floor((box[1]-lo)/h)+1).astype(int);g=np.stack(np.meshgrid(*[np.arange(a,b) for a,b in zip(i0,i1)],indexing='ij'),-1);p=lo+g*h;q=((p-box[0])/hh).reshape(-1,3).T;val=nd.map_coordinates(f,q,order=1,mode='nearest').reshape(g.shape[:-1]);dn=(ax[1]-p[...,1]);w=np.clip((dn-c0)/(c1-c0),0,1);w=w*w*(3-2*w)
        sl=tuple(slice(a,b) for a,b in zip(i0,i1));F[sl]=F[sl]*(1-w)+np.clip(val,-9*h,9*h)*w
log('hands and feet');F=nd.gaussian_filter(F,.75);gr=[nd.sobel(F,axis=k) for k in range(3)]
v,f,_,_=marching_cubes(F,0.0);log('surface',len(f))
lab=np.arange(len(v));import scipy.sparse as sp;from scipy.sparse.csgraph import connected_components as cc
nc,l=cc(sp.coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(v),)*2),directed=False);k=np.bincount(l).argmax();f=f[l[f[:,0]]==k];log('pieces',nc)
V,X=fs.simplify(v.astype(np.float32),f.astype(np.int32),1-TR/len(f));V=np.asarray(V,float);X=np.asarray(X);u=np.unique(X);r=np.full(len(V),-1);r[u]=np.arange(len(u));V=V[u];X=r[X]
N=-np.stack([nd.map_coordinates(g,V.T,order=1) for g in gr],1);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;V=lo+V*h
fn=np.cross(V[X[:,1]]-V[X[:,0]],V[X[:,2]]-V[X[:,0]]);
if (fn*N[X[:,0]]).sum()<0:X=X[:,::-1]
log('light',len(V),len(X))
src=np.where(used)[0];t=cKDTree(S['V'][src]);d,i=t.query(V,k=60,workers=-1);i=src[i];ag=(S['N'][i]*N[:,None]).sum(-1);dp=((S['V'][i]-V[:,None])*N[:,None]).sum(-1);lat=np.sqrt(np.clip(d**2-dp**2,0,None));sm=np.where((ag>.3)&(lat<.004),dp,-1).max(1);sm=np.where(sm<-.5,0,sm);w=np.exp(-(d/.005)**2)*np.clip(ag-.1,0,1)*np.exp(-(np.clip(sm[:,None]-dp,0,None)/.0011)**2)+1e-9*np.exp(-(d/.02)**2)
w/=w.sum(1,keepdims=True);nj=len(JN);WM=np.zeros((len(V),nj))
for k in range(4):np.add.at(WM,(np.repeat(np.arange(len(V)),60),S['I'][i][:,:,k].ravel()),(w*S['W'][i][:,:,k]).ravel())
eg=np.r_[X[:,[0,1]],X[:,[1,2]],X[:,[2,0]]];M_=sp.coo_matrix((np.ones(len(eg)*2),(np.r_[eg[:,0],eg[:,1]],np.r_[eg[:,1],eg[:,0]])),shape=(len(V),)*2).tocsr();M_.data[:]=1;M_=sp.diags(1/np.maximum(1,np.asarray(M_.sum(1)).ravel()))@M_
WM/=WM.sum(1,keepdims=True)+1e-12;soft=1-np.clip(WM[:,ext].sum(1)*1.6,0,1);soft=soft[:,None]
for it in range(22):WM=WM+(M_@WM-WM)*.6*(soft if it>1 else np.maximum(soft,.5))
top=np.argsort(-WM,1)[:,:4];tw=np.take_along_axis(WM,top,1);tw/=tw.sum(1,keepdims=True)
CW=np.zeros((len(V),512));np.add.at(CW,(np.repeat(np.arange(len(V)),60),S['C'][i].ravel()),w.ravel());shade=(w*S['S'][i]).sum(1)
for it in range(5):CW=CW+(M_@CW-CW)*.6
nn=cKDTree(V);dd,ii=nn.query(V,k=9);shade=(shade[ii]*np.exp(-(dd/.005)**2)).sum(1)/np.exp(-(dd/.005)**2).sum(1)
np.savez_compressed(f'sc_{sex}.npz',V=V,N=N,X=X,I=top,W=tw,CW=CW.astype(np.float32),S=shade);log('done',shade.min(),shade.mean())
