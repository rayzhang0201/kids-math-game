"""訓練手寫數字辨識（0～9，第 10 類是看不懂）。產生 js/digits.js。
資料：git clone https://github.com/fgnt/mnist；用法：python3 tools/train_digits.py <mnist 資料夾>；需要 numpy scipy jax"""
import sys,gzip,json,base64,os,numpy as np,time
import jax,jax.numpy as jnp
from scipy.ndimage import affine_transform
D=sys.argv[1];H=os.path.dirname(os.path.abspath(__file__));rng=np.random.default_rng(7)
img=lambda f:np.frombuffer(gzip.open(f'{D}/{f}').read(),np.uint8,offset=16).reshape(-1,28,28)
lab=lambda f:np.frombuffer(gzip.open(f'{D}/{f}').read(),np.uint8,offset=8)
X,Y=img('train-images-idx3-ubyte.gz'),lab('train-labels-idx1-ubyte.gz');XT,YT=img('t10k-images-idx3-ubyte.gz'),lab('t10k-labels-idx1-ubyte.gz')
ST={int(k):v for k,v in json.load(open(H+'/strokes.json')).items()}
def curve(p,n=9):
    p=np.array(p,float)
    if len(p)==2:return p
    q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);o=[]
    for i in range(1,len(q)-2):
        t=np.linspace(0,1,n,endpoint=False)[:,None];a,b,c,d=q[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t**2+(3*b-a-3*c+d)*t**3))
    return np.vstack(o+[q[-2:-1]])
GY,GX=np.mgrid[0:28,0:28]
def raster(strokes,r=1.5):
    """和 js/write.js 的 raster 一模一樣：長邊縮到 19 格，重心放中間"""
    a=np.vstack(strokes);lo,hi=a.min(0),a.max(0);k=19/max((hi-lo).max(),1e-6);P=[(s-lo)*k for s in strokes];d=np.full((28,28),1e9)
    off=(28-(hi-lo)*k)/2
    def draw(off):
        d=np.full((28,28),1e9)
        for s in P:
            s=s+off;A,B=(s[:-1],s[1:]) if len(s)>1 else (s,s);v=B-A;L=np.maximum((v**2).sum(1),1e-9)
            t=np.clip(((GX[...,None]-A[:,0])*v[:,0]+(GY[...,None]-A[:,1])*v[:,1])/L,0,1)
            d=np.minimum(d,np.hypot(GX[...,None]-A[:,0]-t*v[:,0],GY[...,None]-A[:,1]-t*v[:,1]).min(-1))
        return np.clip(r-d+.5,0,1)
    m=draw(off);w=m.sum();c=np.array([(m*GX).sum()/w,(m*GY).sum()/w]);return draw(off+np.round(13.5-c))
def synth(k):
    S=[curve(c) if len(c)>2 else np.linspace(c[0],c[1],8) for c in []];S=[]
    src=ST[k]
    if k==7 and rng.random()<.4:src=src[1:]
    if k==1 and rng.random()<.25:src=[[[[38,26],[50,10]],[[50,10],[50,90]]]]
    if k==4 and rng.random()<.3:src=[[[[60,10],[24,60]],[[24,60],[82,60]]],[[[60,10],[60,92]]]]
    for s in src:
        S.append(np.vstack([curve((np.array(c,float)+rng.normal(0,rng.uniform(1,5),(len(c),2))).tolist()) if len(c)>2 else np.linspace(np.array(c[0],float)+rng.normal(0,3,2),np.array(c[1],float)+rng.normal(0,3,2),8) for c in s])+rng.normal(0,rng.uniform(0,5),2))
    f=rng.uniform(.03,.09);ph=rng.uniform(0,6,4);am=rng.uniform(0,3.5)
    t=rng.normal(0,.16);sh=rng.normal(0,.15);M=np.array([[np.cos(t),-np.sin(t)],[np.sin(t),np.cos(t)]])@np.array([[rng.uniform(.6,1.25),sh],[0,1]])
    S=[(s+am*np.stack([np.sin(s[:,1]*f*2+ph[0]),np.sin(s[:,0]*f*2+ph[1])],1))@M.T for s in S]
    return S
def junk():
    m=rng.integers(5)
    if m==0:return [np.cumsum(rng.normal(0,14,(rng.integers(10,40),2)),0)]
    if m==1:return [np.array([[0,0],[100,0]])+rng.normal(0,6,(2,2))]
    if m==2:return [np.array([[0,0],[80,80]])+rng.normal(0,8,(2,2)),np.array([[80,0],[0,80]])+rng.normal(0,8,(2,2))]
    if m==3:
        x=np.linspace(0,100,24);return [np.stack([x,30*np.sin(x*rng.uniform(.1,.4))+rng.normal(0,3,24)],1)]
    return [s*[-1,1] for s in synth(int(rng.choice([3,4,7])))]
t0=time.time();N=45000
sx=np.empty((N,28,28),np.float32);sy=np.empty(N,int)
for i in range(N):
    k=int(rng.integers(0,11.5)) if True else 0;k=min(k,10);sy[i]=k;sx[i]=raster(synth(k) if k<10 else junk(),rng.uniform(1.0,2.1))
fl=np.isin(Y,[3,4,7])&(rng.random(len(Y))<.12);X2=np.concatenate([X/255.,X[fl][:,:,::-1]/255.]).astype(np.float32);Y2=np.concatenate([Y,np.full(fl.sum(),10)])
print('合成完成',round(time.time()-t0),'秒');V=3000
def aug(b):
    o=np.empty_like(b)
    for i,a in enumerate(b):
        t=rng.normal(0,.17);c,s=np.cos(t),np.sin(t);M=np.array([[c,-s],[s,c]])@np.array([[1/rng.uniform(.82,1.12),rng.normal(0,.12)],[0,1/rng.uniform(.82,1.12)]]);o[i]=affine_transform(a,M,13.5-M@np.array([13.5,13.5])+rng.normal(0,1,2),order=1)
    return o
def init(k):
    ks=jax.random.split(k,4);g=lambda k,s,f:jax.random.normal(k,s)*np.sqrt(2/f)
    return [g(ks[0],(5,5,1,10),25),jnp.zeros(10),g(ks[1],(3,3,10,20),90),jnp.zeros(20),g(ks[2],(500,56),500),jnp.zeros(56),g(ks[3],(56,11),56),jnp.zeros(11)]
def net(p,x,key=None):
    c=lambda x,w,s:jax.lax.conv_general_dilated(x,w,(s,s),'VALID',dimension_numbers=('NHWC','HWIO','NHWC'))
    x=jax.nn.relu(c(x[...,None],p[0],2)+p[1]);x=jax.nn.relu(c(x,p[2],2)+p[3]).reshape(x.shape[0],-1)
    if key is not None:x=x*jax.random.bernoulli(key,.75,x.shape)/.75
    return jax.nn.relu(x@p[4]+p[5])@p[6]+p[7]
def loss(p,x,y,k):
    l=jax.nn.log_softmax(net(p,x,k));return -(l[jnp.arange(len(y)),y]*.93+l.mean(1)*.07).mean()
@jax.jit
def step(p,m,v,i,x,y,k,lr):
    g=jax.grad(loss)(p,x,y,k);m=jax.tree.map(lambda a,b:.9*a+.1*b,m,g);v=jax.tree.map(lambda a,b:.999*a+.001*b*b,v,g)
    return jax.tree.map(lambda p,m,v:p-lr*(m/(1-.9**i))/(jnp.sqrt(v/(1-.999**i))+1e-8),p,m,v),m,v
p=init(jax.random.PRNGKey(1))
m=v=jax.tree.map(jnp.zeros_like,p);i=0;E=14;ax=np.concatenate([X2,sx[V:]]);ay=np.concatenate([Y2,sy[V:]]);T=E*(len(ax)//128)
acc=lambda p,x,y:float(np.mean(np.concatenate([np.array(net(p,jnp.array(x[j:j+2000]))).argmax(1) for j in range(0,len(x),2000)])==y))
for e in range(E):
    o=rng.permutation(len(ax));A=ax.copy();h=rng.permutation(len(X2))[:len(X2)*2//3];A[h]=aug(ax[h])
    for j in range(0,len(o)-127,128):
        i+=1;b=o[j:j+128];p,m,v=step(p,m,v,i,A[b],ay[b],jax.random.PRNGKey(i),.002*.5*(1+np.cos(np.pi*i/T))+1e-5)
    print(e,round(time.time()-t0),'秒 MNIST',acc(p,XT/255.,YT),'筆劃',acc(p,sx[:V],sy[:V]),flush=True)
out=[];q=[]
for a in p:
    a=np.array(a);s=float(np.abs(a).max()/127);z=np.round(a/s).astype(np.int8);q.append(jnp.array(z*s,jnp.float32));out.append({'n':z.size,'s':round(s,8),'b':base64.b64encode(z.tobytes()).decode()})
print('壓縮後 MNIST',acc(q,XT/255.,YT),'筆劃',acc(q,sx[:V],sy[:V]))
open(H+'/../js/digits.js','w').write('/* 手寫數字辨識的參數，由 tools/train_digits.py 產生（訓練資料：MNIST，CC BY-SA 3.0，加上自製筆劃） */\nconst DIGITNET='+json.dumps(out)+',STROKES='+json.dumps(json.load(open(H+'/strokes.json')),separators=(',',':'))+';\n')
np.savez('/tmp/check.npz',x=sx[:200],y=sy[:200],l=np.array(net(q,jnp.array(sx[:200]))))
