exec(open('/home/claude/mh/port2.py').read().split("if __name__=='__main__'")[0])
src=open('/home/claude/mh/ren.py').read();exec(src[src.index("def fit("):src.index("STAND.update")])
from scipy.sparse import coo_matrix,diags
def run(s):
    O=old(s);J=O['J'];P=O['P'];b=np.unique(BF);W=lambda g,c='':warp(fit(s,g,c)[0],J,s);L=W(18)
    nm=O['names'];od=np.take_along_axis(O['I'],O['W'].argmax(1)[:,None],1)[:,0];armo=np.array([bool(re.search(r'^(upper_arm|forearm|radius|hand|index|middle|ring|little|thumb)',n)) for n in nm])[od];keep=np.array([bool(re.search(r'hand|index|middle|ring|little|thumb|head|toes',n)) for n in nm])
    hold=(O['W']*keep[O['I']]).sum(1);arm=ARM[b]>.5
    fields_={'a':W(28)-L,'b':W(40)-W(28),'belly':W(34,'belly')-W(34),'hips':W(34,'hips')-W(34),'fit':warp(fit(s,24,'t3')[0],J,s)-warp(fit(s,24,'')[0],J,s)}
    X=O['X'];key=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True)[1];key=key.ravel();n=key.max()+1;Xk=key[X];E=np.unique(np.sort(np.r_[Xk[:,[0,1]],Xk[:,[1,2]],Xk[:,[2,0]]],1),axis=0);M=coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(n,n)).tocsr();D=diags(1/np.maximum(1,np.asarray(M.sum(1)).ravel()));first=np.zeros(n,int);first[key]=np.arange(len(key))
    out={}
    for k,F_ in fields_.items():
        R=np.zeros((len(P),3))
        for sel,pool in((armo,b[arm]),(~armo,b[~arm])):
            i=np.where(sel)[0];d,q=cKDTree(L[pool]).query(P[i],10);w=1/(d+.012)**2;w/=w.sum(1,keepdims=True);R[i]=(F_[pool][q]*w[:,:,None]).sum(1)
        R*=np.clip(1-hold*1.15,0,1)[:,None];r=R[first]
        for _ in range(22): r=.35*r+.65*(D@(M@r))
        out[k]=r[key]
    # check: the waist this gives against the published formula
    def cut(P_,u):
        y=J['thigh_l'][1]+u*(J['upper_arm_l'][1]-J['thigh_l'][1]);e=np.sort(np.r_[X[:,[0,1]],X[:,[1,2]]],1);e=e[(~armo[e]).all(1)];a,c=P_[e[:,0]],P_[e[:,1]];k=(a[:,1]-y)*(c[:,1]-y)<0;t=(y-a[k,1])/(c[k,1]-a[k,1]);p=(a[k]+(c[k]-a[k])*t[:,None])[:,[0,2]];from scipy.spatial import ConvexHull;h=ConvexHull(p);q=p[h.vertices];return 100*np.linalg.norm(q-np.roll(q,1,0),axis=1).sum()
    tall_={'f':158.7,'m':171.6}[s];print(s,'base waist %.0f'%cut(P,.35),[(g,'%.0f'%cut(P+out['a']*min(1,(g-18)/10)+out['b']*max(0,(g-28)/12),.35),'formula %.0f'%({'f':29.5+2.218*g,'m':28.2+2.521*g}[s])) for g in(22,28,33,40)])
    mx={k:float(np.abs(a).max()) for k,a in out.items()};raw=b''.join(((np.diff(np.round(a/mx[k]*127).astype(int),axis=0,prepend=np.zeros((1,3),int)))&255).astype('u1').T.tobytes() for k,a in out.items());z=gzip.compress(raw,9);js='(window.KLFAT=window.KLFAT||{}).%s={m:%s,b:"%s"};'%(s,json.dumps(mx),base64.b64encode(z).decode());open(f'/home/claude/kamlife-coach/client/public/plan/t/k3/fat-{s}.js','w').write(js);print(len(js)//1024,'KB',mx)
for s in 'fm': run(s)
