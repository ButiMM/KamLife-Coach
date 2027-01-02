import json,re,gzip,base64,numpy as np
T3='/home/claude/kamlife-coach/client/public/plan/t/k3/'
def load(sex):
    s=open(T3+f'body-{sex}.js').read();i=s.index('={m:')+4 if '={m:' in s else 0
    d=json.JSONDecoder();m,e=d.raw_decode(s[i:]);b=re.search(r'b:"([^"]+)"',s[i+e:]).group(1);u=np.frombuffer(gzip.decompress(base64.b64decode(b)),'u1');n=m['n'];o=0
    def d16(k,c):
        nonlocal o;N=k*c;a=u[o:o+N].astype(int)<<8|u[o+N:o+2*N];o+=2*N;a=np.where(a&1,-((a+1)>>1),a>>1).reshape(c,k);return (np.cumsum(a,1)&65535).T
    def d8(c,sg=0):
        nonlocal o;a=(np.cumsum(u[o:o+n*c].reshape(c,n).astype(int),1)&255).T;o+=n*c;return np.where(a>127,a-256,a) if sg else a
    q=d16(n,3);X=d16(m['t']*3,1).reshape(-1,3);I=d8(4);W=d8(4)/255.;N=d8(3,1);SW=d8(3,1);g3=d8(3);w3=d8(3);sh=d8(2)
    lo,hi=np.array(m['lo']),np.array(m['hi']);P=lo+q/65535*(hi-lo);J={j['name']:np.array(j['position']) for j in m['meta']['joints']};names=[j['name'] for j in m['meta']['joints']]
    return dict(P=P,X=X,I=I,W=W/np.maximum(1e-6,W.sum(1,keepdims=True)),N=N/127.,SW=SW,g3=g3,w3=w3,sh=sh,J=J,names=names,m=m)
def fat(sex,n):
    s=open(f'/home/claude/gar/old-fat-{sex}.js').read();m=json.loads(re.search(r'm:(\{.*?\})',s).group(1));u=np.frombuffer(gzip.decompress(base64.b64decode(re.search(r'b:"([^"]+)"',s).group(1))),'u1');r={}
    for i,(k,v) in enumerate(m.items()):
        a=np.cumsum(u[i*n*3:(i+1)*n*3].reshape(3,n).astype(int),1)&255;r[k]=(np.where(a>127,a-256,a)/127*v).T
    return r
