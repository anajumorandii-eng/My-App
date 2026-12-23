import numpy as np,re,json,sys
from ext import corpo
from cab import le,solda
from glb import salva
import fast_simplification as fs
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix,diags
PELE,CABELO,ROUPA,CALCA,SAPATO,BRANCO,IRIS,LABIO,GOLA,CINTO=range(10)
COR=np.array([[.72,.48,.33],[.14,.1,.08],[.55,.22,.2],[.3,.26,.22],[.12,.09,.07],[.9,.88,.84],[.12,.08,.05],[.6,.33,.27],[.86,.82,.72],[.28,.17,.1]])
def lap(X,I,n,peso,k=.5):
    a=np.r_[I[:,0],I[:,1],I[:,2],I[:,1],I[:,2],I[:,0]];b=np.r_[I[:,1],I[:,2],I[:,0],I[:,0],I[:,1],I[:,2]]
    A=coo_matrix((np.ones(len(a)),(a,b)),shape=(len(X),)*2).tocsr();A.data[:]=1;D=diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1));M=D@A
    X=X.copy()
    for i in range(n):
        for q in (.5,-.53): X+=peso[:,None]*q*(M@X-X)  # vai e volta: alisa sem emagrecer
    return X
def nor(X,I):
    f=np.cross(X[I[:,1]]-X[I[:,0]],X[I[:,2]]-X[I[:,0]]);N=np.zeros_like(X);[np.add.at(N,I[:,k],f) for k in range(3)];return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-9)
def R(eixo,g):
    a=np.array(eixo,float);a/=np.linalg.norm(a);t=np.radians(g);K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]);return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
G=[('hand',r'^(hand|palm|f_|thumb)'),('forearm',r'^forearm'),('upper_arm',r'^upper_arm'),('foot',r'^(foot|toe|heel)'),('shin',r'^shin'),('thigh',r'^thigh')]
from alta import est
from alta import est
S=lambda x:(lambda v:v*v*(3-2*v))(np.clip(x,0,1))
def pronto(sexo):
    if sexo=='h':
        ps,_=le('764ea777dc9a4067a06d8355280f17e4');X,U,I=solda(*ps[0])
        H={'upper_arm':(.098,.795,-.04),'forearm':(.236,.683,-.047),'hand':(.342,.607,-.027),'thigh':(.055,.53,-.005),'shin':(.074,.285,-.012),'foot':(.088,.05,-.025),'spine.004':(0,.845,-.03),'spine.005':(0,.862,-.02),'spine':(0,.55,0),'spine.003':(0,.73,0)}
        X=X.astype(float);X[:,1]-=X[:,1].min();e=1/X[:,1].max();X*=e;X[:,0]-=X[X[:,1]>.9][:,0].mean()
        H={(k+'.L' if k in('upper_arm','forearm','hand','thigh','shin','foot') else k):np.array(v,float) for k,v in H.items()}
        for k in [k for k in H if k.endswith('.L')]: H[k[:-1]+'R']=H[k]*[-1,1,1]
    else:
        c=corpo(166,2,1);H=dict(zip(c['names'],c['heads']-[1.5,0,0]));X,I=est(322);X=X-[(X[:,0].min()+X[:,0].max())/2,0,0];X[:,1]-=X[:,1].min();e=1/X[:,1].max();X=X*e;H={k:v*e for k,v in H.items()}
    W={}
    for L,s in(('L',1),('R',-1)):
        a,b,c_=(H[g+'.'+L] for g in('upper_arm','forearm','hand'));d=(c_-a)/np.linalg.norm(c_-a);t=(X-a)@d;dist=np.linalg.norm(X-a-np.outer(np.clip(t,0,None),d),axis=1)
        perto=S((.105-dist)/.04)*(X[:,0]*s>.045)
        def corta(j,v,l): return S(((X-j)@v)/l+.5)
        va=(b-a)/np.linalg.norm(b-a);vb=(c_-b)/np.linalg.norm(c_-b)
        ua=corta(a,va,.075)*np.where((X-a)@va>.07,(X[:,0]*s>.05)*(dist<(.1 if sexo=='h' else .08)),perto);fo=corta(b,(va+vb)/2,.05)*(ua>.5);ha=corta(c_,vb,.03)*(ua>.5)
        W['upper_arm'+L]=ua-np.minimum(fo,ua);W['forearm'+L]=np.minimum(fo,ua)-np.minimum(ha,ua);W['hand'+L]=np.minimum(ha,ua)
        la=S((X[:,0]*s)/.03+.5)*(ua<.05);y=X[:,1]
        th=S((H['thigh.'+L][1]+.035-y)/.09)*la;sh=S((H['shin.'+L][1]-y)/.06+.5)*la;fo=S((H['foot.'+L][1]-y)/.035+.5)*la
        W['thigh'+L]=th-np.minimum(sh,th);W['shin'+L]=np.minimum(sh,th)-np.minimum(fo,th);W['foot'+L]=np.minimum(fo,th)
        # O modelo de origem é musculoso; quem vive de roça ou de escritório, não.
        if sexo=='h':
            q=a+np.outer((X-a)@va,va);m=(W['upper_arm'+L]+W['forearm'+L]*.8)[:,None]*.24;X=X+(q-X)*m
    if sexo=='h': X[:,0]*=1-.07*S((X[:,1]-.6)/.1)*S((.86-X[:,1])/.03);X[:,2]*=1-.08*S((X[:,1]-.62)/.1)
    return X,I,W,H
def cad(H,L,b,f,m): return {'upper_arm':b,'forearm':f,'hand':m}
def posar(X,W,H,P):
    # P: {'upper_armL':(R),...}; compõe da raiz para a ponta
    V=np.zeros_like(X);resto=np.ones(len(X))
    pontas={}
    for L in 'LR':
        for cadeia in (('upper_arm','forearm','hand'),('thigh','shin','foot')):
            M=np.eye(3);t=np.zeros(3)
            for g in cadeia:
                j=H[g+'.'+L];r=P.get(g+L,np.eye(3))
                # rotação no referencial do pai já girado
                p=M@j+t;M2=M@r;t=p-M2@j;M=M2;w=W[g+L];V+=w[:,None]*((X@M.T)+t);resto-=w
                pontas[g+L]=M@j+t
            fim=H['hand.'+L] if cadeia[0]=='upper_arm' else None
            if fim is not None: pontas['palma'+L]=M@(H['hand.'+L]+(H['hand.'+L]-H['forearm.'+L])*.38)+t
    return V+np.clip(resto,0,1)[:,None]*X,pontas
Zf=lambda g:R([1,0,0],-g)   # para a frente
def lado(L,g): return R([0,0,1],(-g if L=='L' else g))  # aproxima do corpo
def pose(nome,pernas,sexo):
    P={}
    fecha=36 if sexo=='h' else 17
    P['upper_armL']=Zf(4)@lado('L',fecha);P['forearmL']=Zf(16)@lado('L',9);P['handL']=lado('L',4)
    if nome=='baixo': P['upper_armR']=Zf(-3)@lado('R',fecha);P['forearmR']=Zf(20)@lado('R',9);P['handR']=lado('R',4)
    if nome=='frente': P['upper_armR']=Zf(22)@lado('R',fecha-2);P['forearmR']=Zf(72)@lado('R',14);P['upper_armL']=Zf(8)@lado('L',fecha);P['forearmL']=Zf(26)@lado('L',12)
    if nome=='alto': P['upper_armR']=Zf(118)@lado('R',6);P['forearmR']=Zf(42);P['handR']=np.eye(3)
    ap=1 if sexo=='h' else 5
    for L,s in (('L',1),('R',-1)): P['thigh'+L]=R([0,0,1],-s*ap);P['foot'+L]=R([0,0,1],s*3)
    if pernas=='passo':
        P['thighL']=Zf(24)@P['thighL'];P['shinL']=Zf(-8);P['footL']=Zf(-6);P['thighR']=Zf(-18)@P['thighR'];P['shinR']=Zf(-24);P['footR']=Zf(28)
        P['upper_armL']=Zf(-18)@P['upper_armL']
        if nome=='baixo':P['upper_armR']=Zf(22)@P['upper_armR']
    if pernas=='parado': P['thighL']=Zf(5)@P['thighL'];P['shinL']=Zf(-7);P['footL']=R([0,1,0],14);P['footR']=R([0,1,0],-8)
    if pernas=='sentado':
        for L in 'LR': P['thigh'+L]=Zf(84)@P['thigh'+L];P['shin'+L]=Zf(-82)
    if pernas=='montado':
        for L,q in (('L',1),('R',-1)): P['thigh'+L]=R([0,0,1],q*30)@Zf(52);P['shin'+L]=R([0,0,1],-q*8)@Zf(-58);P['foot'+L]=R([0,0,1],-q*18)
    return P
def ruido(X,f,s): return (np.sin(X[:,0]*f+s)*np.cos(X[:,1]*f*.9+s*2)+np.sin(X[:,2]*f*1.3+s*3)*np.cos(X[:,0]*f*.7+X[:,1]*f*.5))/2
def loft(X,sel,y0,y1,folga,abre,dobras,fundo,n=40,m=12,cres=1.,sem=0):
    """Pano pendurado: em cada altura, contorno que envolve o corpo e nunca aperta para baixo."""
    P=X[sel];th=np.linspace(0,2*np.pi,n,endpoint=False);D=np.c_[np.cos(th),np.sin(th)];rs=[];cs=[]
    ys=np.linspace(y0,y1,m);ant=None;c0=P[np.abs(P[:,1]-y0)<.03][:,[0,2]].mean(0)
    for i,y in enumerate(ys):
        q=P[np.abs(P[:,1]-y)<.035][:,[0,2]]-c0
        q=P[(P[:,1]>max(y,.13)-.03)&(P[:,1]<max(y,.13)+.03)][:,[0,2]]-c0
        if len(q):  # contorno convexo visto do centro
            h=(q@D.T).max(0);cs_=np.cos(th[:,None]-th[None]);r=np.where(cs_>.2,h[None]/np.maximum(cs_,.2),9).min(1)
        else: r=np.zeros(n)
        r=np.maximum(r,.02)+folga+abre*(i/(m-1))**cres
        if ant is not None: r=np.maximum(r,ant)
        ant=r;rs.append(r)
    V=[];u=np.linspace(0,1,m)
    for i,y in enumerate(ys):
        d=1+fundo*(u[i]**.8)*(np.sin(th*dobras+sem)+.5*np.sin(th*(dobras*1.7//1)+sem*2+u[i]*1.5))
        # suporte -> raio aproximado
        r=rs[i]*d;V.append(np.c_[c0[0]+D[:,0]*r,np.full(n,y+.004*np.sin(th*3+sem)),c0[1]+D[:,1]*r])
    V=np.concatenate(V);I=[]
    for i in range(m-1):
        for j in range(n): a,b,c,d=i*n+j,i*n+(j+1)%n,(i+1)*n+j,(i+1)*n+(j+1)%n;I+=[[a,b,c],[b,d,c]]
    return V,np.array(I)
def junta(L):
    X=np.concatenate([l[0] for l in L]);o=0;I=[];K=[]
    for x,i,k in L: I.append(i+o);K.append(np.full(len(i),k) if np.isscalar(k) else k);o+=len(x)
    return X,np.concatenate(I),np.concatenate(K)
def reduz(X,I,K,alvo,agg=3):
    if len(I)<=alvo: return X,I,K
    A,B=fs.simplify(X.astype(np.float32),I.astype(np.int32),target_count=alvo,agg=agg);A=A.astype(float)
    ka=cKDTree(X[I].mean(1));_,q=ka.query(A[B].mean(1),k=3);v=K[q];return A,B,np.where(v[:,1]==v[:,2],v[:,1],v[:,0])
def monta(sexo,roupa,braco,pernas,alvo):
    X,I,W,H=pronto(sexo);P=pose(braco,pernas,sexo);Y,pt=posar(X,W,H,P)
    if pernas not in('sentado','montado'): Y[:,1]-=Y[:,1].min()*1;[pt.__setitem__(k,v) for k,v in pt.items()]
    y=X[:,1];maos=W['handL']+W['handR'];bracos=sum(W[g+l] for g in('upper_arm','forearm') for l in 'LR');pes=(W['footL']+W['footR']);ante=W['forearmL']+W['forearmR'];x=np.abs(X[:,0])
    pesc=H['spine.004'][1]+.012
    reg=np.full(len(X),ROUPA)
    cint=H['spine'][1]+.045
    pern=(bracos+maos<.4)&(y<cint)
    reg[pern]=CALCA;reg[(pes>.5)|(y<.032)]=SAPATO;reg[maos>.45]=PELE;reg[(y>pesc)&(bracos<.3)]=PELE
    if roupa!='calca': reg[(y<.3)&(pes<=.5)&(y>=.032)]=PELE
    # sem dedos do pé e com tecido solto: alisa antes de afastar
    N=nor(Y,I);tec=np.isin(reg,(ROUPA,CALCA)).astype(float)
    Y=lap(Y,I,14 if sexo=='h' else 8,tec*.9);Y=lap(Y,I,10,(reg==SAPATO)*1.)
    N=nor(Y,I);fol=np.zeros(len(X));fol[reg==ROUPA]=.009;fol[reg==CALCA]=.012;fol[reg==SAPATO]=.008
    punho=np.clip((ante-.5)*2,0,1)*(reg==ROUPA);fol+=punho*.004;barra=(reg==CALCA)*np.clip((.24-y)/.18,0,1);fol+=barra*.013
    amas=ruido(Y,70,1.3)*.0035+ruido(Y,130,4.)*.0018;fol+=tec*amas
    Y=Y+N*fol[:,None]
    K=np.array([np.bincount(reg[t],minlength=10).argmax() for t in I])
    # tira a cabeça: entra a esculpida
    corte=H['spine.005'][1]+.018;fica=~((X[I][:,:,1]>corte).all(1)&(bracos[I]<.2).all(1));I2,K2=I[fica],K[fica]
    per=(bracos+maos<.35);cy=Y[I2][:,:,1].mean(1);br=(bracos+maos)[I2].mean(1)>.3;Q=[]
    def some(y0,y1): return ~((cy>y0)&(cy<y1)&~br)
    if roupa=='calca':
        manter=np.ones(len(I2),bool)
        if pernas not in('sentado','montado'): manter=some(cint-.05,cint+.045);Q=[(loft(Y,per&(y>.3),cint+.06,cint-.07,.005,.007,5,.025,30,5,1.,.7),ROUPA),(loft(Y,per&(y>.3),cint+.012,cint-.008,.0135,0,5,.0,30,2),CINTO)]

    elif roupa=='tunica': pe=H['spine.003'][1];manter=some(.075,pe);Q=[(loft(Y,per,pe+.03,.035,.006,.03,7,.05,40,9,1.5,.4),ROUPA),(loft(Y,per,cint+.045,cint+.028,.0165,0,5,0,30,2),CINTO)]
    else: manter=some(.075,cint+.04);Q=[(loft(Y,per,cint+.06,.03,.008,.075,9,.055,44,8,1.2,.4),CALCA),(loft(Y,per,cint+.072,cint+.05,.0095,0,5,0,30,2),CINTO)]
    if roupa!='tunica': pc=H['spine.004'][1];Q.append((loft(Y,(bracos<.05)&(y>.8)&(np.hypot(Y[:,0],Y[:,2]-H['spine.005'][2])<.055),pc+.016,pc-.004,.0035,.004,5,0,18,2),GOLA))
    I2,K2=I2[manter],K2[manter];use=np.unique(I2);m=np.full(len(Y),-1);m[use]=np.arange(len(use));X3,I3,K3=reduz(Y[use],m[I2],K2,int(alvo-sum(len(q[0][1]) for q in Q)*(1 if alvo>900 else .3)))
    if alvo<900: Q=[(reduz(*q[0],np.zeros(len(q[0][1]),int),max(20,int(len(q[0][1])*.3)))[:2],q[1]) for q in Q]
    X3,I3,K3=junta([(X3,I3,K3)]+[(*q[0],q[1]) for q in Q])
    return X3,I3,K3,{'d':pt['palmaR'].tolist(),'e':pt['palmaL'].tolist(),'pescoco':[0,H['spine.005'][1],H['spine.005'][2]]}
def cabeca(sexo,alvo):
    u={'h':'0aa8cccf08624039b72a50ff7e2490b6','m':'f62bfd9c3ad047e08cd932fef6c40dc6','a':'7a8eb467c52d4796919af35b0cc2cef8'}[sexo];ps,_=le(u)
    X,U,I=solda(*ps[0]);
    c=X[:,0].mean() if sexo!='a' else (X[:,0].min()+X[:,0].max())/2;X=X-[c,0,0]
    q=X[:,1]
    if sexo=='h':  qx,topo,olho,boca,nariz,oz=7.6,29.8,17.6,10.9,13.8,9.
    if sexo=='m':  qx,topo,olho,boca,nariz,oz=7.4,29.4,17.4,10.4,13.6,8.2
    if sexo=='a':  qx,topo,olho,boca,nariz,oz=.35,12.5,6.1,2.2,4.3,4.2
    s=1/(topo-qx);X=(X-[0,qx,0])*s;return X,I,dict(olho=(olho-qx)*s,boca=(boca-qx)*s,nariz=(nariz-qx)*s)
if __name__=='__main__':
    import itertools
    vs=[('h','calca','baixo','parado'),('h','calca','frente','passo'),('h','tunica','alto','parado'),('m','saia','frente','parado'),('h','calca','frente','sentado')]
    arqs=[]
    for i,v in enumerate(vs):
        X,I,K,p=monta(*v,1700);print(v,len(X),len(I),np.round(p['d'],3));V=X[I].reshape(-1,3);NN=nor(X,I)[I].reshape(-1,3);C=np.repeat(COR[K],3,0)**2.2;f=f'sk/t{i}.glb';
        salva(f,X,I);arqs.append(f)
        # malha com cor por face e normal suave
        J=np.arange(len(V)).reshape(-1,3);salva(f,V,J,C,NN)
