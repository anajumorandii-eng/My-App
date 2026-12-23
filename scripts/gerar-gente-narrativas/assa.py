import numpy as np,json,struct,sys,os
import gente as g
from gente import *
ROSTO={'h':dict(olho=(.155,.484),boca=.105,sobr=.572,testa=.86),'m':dict(olho=(.168,.457),boca=.118,sobr=.553,testa=.83),'a':dict(olho=(.167,.478),boca=.12,sobr=.56,testa=.8)}
def zde(X,x,y,r=.035):
    q=X[(np.hypot(X[:,0]-x,X[:,1]-y)<r)&(X[:,2]>0)];return q[:,2].max() if len(q) else .4
def elipse(cx,cy,z,rx,ry,n,curva=0,inc=0):
    t=np.linspace(0,2*np.pi,n,endpoint=False);V=np.c_[cx+rx*np.cos(t),cy+ry*np.sin(t)+inc*np.cos(t)*rx,z-curva*np.cos(t)**2*rx];V=np.r_[[[cx,cy,z+.004]],V];return V,np.array([[0,i+1,(i+1)%n+1] for i in range(n)])
def tira(P,h):
    P=np.array(P);n=len(P);u=np.linspace(-1,1,n);e=h*(1-.75*np.abs(u)**2)[:,None]*[0,1,0];V=np.r_[P+e,P-e];return V,np.array([[i,n+i,i+1] for i in range(n-1)]+[[i+1,n+i,n+i+1] for i in range(n-1)])
def cabeca(s,alvo):
    X,I,_=g.cabeca(s,0);R_=ROSTO[s];y=X[:,1];C=X[I].mean(1)
    corte=C[:,1]>-.2;I=I[corte];use=np.unique(I);m=np.full(len(X),-1);m[use]=np.arange(len(use));X,I=X[use],m[I];C=X[I].mean(1)
    lab=(np.abs(C[:,1]-R_['boca'])<.052*(1-(np.abs(C[:,0])/.16)**2))&(C[:,2]>.25)&(np.abs(C[:,0])<.15);K=np.where(lab,LABIO,PELE)
    P=[reduz(X,I,K,alvo)]
    ox,oy=R_['olho']
    for q in (-1,1):
        z=max(zde(X,q*ox,oy,.05),zde(X,q*ox,oy+.02,.04))+.002
        if alvo>300:
            a=elipse(q*ox,oy,z,.062,.026,10,.35);P.append((*a,BRANCO));b=elipse(q*ox,oy+.002,z+.006,.026,.026,8);P.append((*b,IRIS))
            P.append((*tira([[q*ox+t*.066,oy+.027-.012*t*t+.0,z+.008-.02*abs(t)] for t in np.linspace(-1,1,5)],.006),IRIS))
        else: P.append((*elipse(q*ox,oy,z+.004,.05,.024,6),IRIS))
        P.append((*tira([[q*ox+t*.085*q+q*.0,R_['sobr']+.012-.02*t*t,zde(X,q*ox+t*.085*q,R_['sobr']+.01,.045)+.006] for t in np.linspace(-1,1,5)],.015 if s!='m' else .010),CABELO))
    return junta(P)
def cabelo(s,tipo,alvo):
    X,I,_=g.cabeca(s,0);R_=ROSTO[s];N=nor(X,I);a=np.abs(np.arctan2(X[:,0],X[:,2]+.06))  # 0 frente, pi atras
    y=X[:,1];linha=np.interp(a,[0,.7,1.05,1.35,1.75,2.2,3.15],[R_['testa'],R_['testa']-.03,.62,.42,.44,.18,.1]) if tipo!='longo' else np.interp(a,[0,.7,1.05,1.35,1.75,2.2,3.15],[R_['testa'],R_['testa']-.05,.6,.36,.3,.05,0])
    ore=(np.abs(X[:,0])>.405)&(y<.6)
    d=S((y-linha)/.07)*(~ore)
    esp={'curto':.045,'crespo':.062,'preso':.05,'longo':.06,'ralo':.02}[tipo]
    ru=ruido(X,26,2.)*.5+ruido(X,55,5.)*.5 if tipo!='crespo' else ruido(X,60,2.)*.6+ruido(X,110,5.)*.6
    topo=S((y-.6)/.4)*(.03 if tipo in('curto','longo') else 0)
    Y=X+N*(-.012+d*(esp+topo+ru*.02))[:,None];k=(d[I]>.02).any(1);J=I[k];use=np.unique(J);m=np.full(len(X),-1);m[use]=np.arange(len(use))
    P=[(*reduz(Y[use],m[J],np.zeros(len(J),int),alvo)[:2],CABELO)]
    if tipo=='preso':
        t=np.linspace(0,2*np.pi,11)[:-1];V=[];F=[]
        for i,f in enumerate(np.linspace(-1.3,1.3,6)): V+=[[.17*np.cos(f)*np.cos(q),.6+.17*np.sin(f),-.68+.14*np.cos(f)*np.sin(q)] for q in t]
        for i in range(5):
            for q in range(10): a_,b,c,d_=i*10+q,i*10+(q+1)%10,i*10+10+q,i*10+10+(q+1)%10;F+=[[a_,c,b],[b,c,d_]]
        P.append((np.array(V),np.array(F),CABELO))
    if tipo=='longo':
        V=[];F=[];n=13;m_=7
        for i,yy in enumerate(np.linspace(.62,-.48,m_)):
            for t in np.linspace(1.35,2*np.pi-1.35,n): r=.5+.03*np.sin(t*9+i*.4)+.05*(i/m_);V.append([np.sin(t)*r*.98,yy+.03*np.sin(t*5),np.cos(t)*r*1.08-.1])
        for i in range(m_-1):
            for q in range(n-1): a_,b,c,d_=i*n+q,i*n+q+1,(i+1)*n+q,(i+1)*n+q+1;F+=[[a_,c,b],[b,c,d_]]
        P.append((np.array(V),np.array(F),CABELO))
    return junta(P)
def barba(s,alvo):
    X,I,_=g.cabeca(s,0);R_=ROSTO[s];N=nor(X,I);a=np.abs(np.arctan2(X[:,0],X[:,2]+.06));y=X[:,1];b=R_['boca']
    sup=np.interp(a,[0,.32,.5,.9,1.3,1.6],[b+.085,b+.08,b+.05,b+.1,.42,.42]);d=S((sup-y)/.05)*S((y+.13)/.06)*(a<1.42)*S((X[:,2]+.05)/.1)
    boca=(np.abs(y-b)<.042*(1-(X[:,0]/.14)**2))&(np.abs(X[:,0])<.13);d=d*~boca
    Y=X+N*(-.012+d*(.045+.03*S((b-y)/.1)+ruido(X,45,1.)*.02))[:,None];k=(d[I]>.05).all(1);J=I[k];use=np.unique(J);m=np.full(len(X),-1);m[use]=np.arange(len(use));A,B,_=reduz(Y[use],m[J],np.zeros(len(J),int),alvo);return A,B,np.full(len(B),CABELO)
def fecha(X,I,K):
    K=np.asarray(K)[:len(I)];V=[];N=[];J=[];Q=[];o=0
    f=np.cross(X[I[:,1]]-X[I[:,0]],X[I[:,2]]-X[I[:,0]])
    for r in np.unique(K):
        s=K==r;use,inv=np.unique(I[s],return_inverse=True);inv=inv.reshape(-1,3);n=np.zeros((len(use),3));[np.add.at(n,inv[:,k],f[s]) for k in range(3)];V.append(X[use]);N.append(n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-12));J.append(inv+o);Q.append(np.full(s.sum(),r));o+=len(use)
    return np.concatenate(V),np.concatenate(N),np.concatenate(J),np.concatenate(Q)
def ao(V,N,T,n=40,alc=.35):
    """Quanto do céu cada ponto enxerga: é o que assenta dobra, axila e queixo."""
    rng=np.random.default_rng(3);D=rng.normal(size=(n,3));D/=np.linalg.norm(D,axis=1,keepdims=True);A,B,C=T[:,0],T[:,1]-T[:,0],T[:,2]-T[:,0];r=np.zeros(len(V));w=np.zeros(len(V));O=V+N*.004
    for d in D:
        c=N@d;m=np.where(c>.08)[0];P=np.cross(d,C);det=(B*P).sum(1);ok=np.abs(det)>1e-12;inv=np.where(ok,1/np.where(ok,det,1),0)
        h=np.zeros(len(m),bool);P=P.astype(np.float32);inv_=inv.astype(np.float32);A_=A.astype(np.float32);B_=B.astype(np.float32);C_=C.astype(np.float32);dd=d.astype(np.float32)
        for z in range(0,len(m),400):
            S0=O[m[z:z+400]].astype(np.float32)[:,None]-A_[None];u=(S0*P).sum(2)*inv_;Qq=np.cross(S0,B_[None]);v=(Qq@dd)*inv_;t=(Qq*C_[None]).sum(2)*inv_
            h[z:z+400]=((u>0)&(v>0)&(u+v<1)&(t>.002)&(t<alc)).any(1)
        if d[1]<0: h|=(O[m][:,1]/-d[1]<alc)
        w[m]+=c[m];r[m]+=c[m]*(~h)
    return r/np.maximum(w,1e-6)
ESC=.137;  # altura da cabeça em corpos
def poe(P,pe,s): 
    X,I,K=P;return X*ESC*(1 if s!='m' else .98)+np.array([0,1-ESC if s!='m' else 1-ESC*.98,pe[2]+.012]),I,K
def grava(f,pecas):
    cab=[];buf=b''
    def poe_(b):
        global _;nonlocal buf
        buf+=b'\0'*(-len(buf)%4);o=len(buf);buf+=b;return o
    for n,(V,N,I,K,A,pt) in pecas.items():
        cab.append(dict(n=n,v=len(V),t=len(I),p=poe_((V/1.4*32767).round().astype(np.int16).tobytes()),m=poe_((N*127).round().astype(np.int8).tobytes()),o=poe_((A*255).round().astype(np.uint8).tobytes()),i=poe_(I.astype(np.uint16).tobytes()),k=poe_(K.astype(np.uint8).tobytes()),**({'d':[round(x,3) for x in pt['d']],'e':[round(x,3) for x in pt['e']]} if pt else {})))
    j=json.dumps(cab,separators=(',',':')).encode();j+=b' '*(-len(j)%4);open(f,'wb').write(struct.pack('<I',len(j))+j+buf);print(f,(len(j)+len(buf))//1024,'KB')
def _peca(a):
    n,p,h,pt=a;V,N,I,K=fecha(*p)
    if n[:6]=='cabeca': A=ao(V,N,V[I],24,.08)
    elif h[1] is not None and n[:6] in('cabelo','barba-'): A=ao(V,N,h[0][h[1]],24,.08)
    else: A=ao(V,N,np.concatenate([V[I],h[0][h[1]]]),24)
    return n,(V,N,I,K,A,pt)
def tudo(corpo_,cab_,cabl):
    from multiprocessing import Pool
    T=[];heads={};leve={}
    for s in 'hma':
        _,_,_,H=pronto('m' if s=='m' else 'h');b=H['spine.005']
        heads[s]=poe(cabeca(s,cab_),b,s);leve[s]=poe(cabeca(s,90),b,s);T.append(('cabeca-'+s,heads[s],heads[s],None))
        for t in {'h':('curto','ralo','longo'),'a':('crespo','longo'),'m':('preso','longo')}[s]: T.append((f'cabelo-{s}-{t}',poe(cabelo(s,t,cabl),b,s),leve[s],None))
        if s!='m': T.append(('barba-'+s,poe(barba(s,cabl*2//3),b,s),leve[s],None))
    vs=[('h','calca',b,'parado') for b in('baixo','frente','alto')]+[('h','calca',b,'passo') for b in('baixo','frente')]+[('h','calca','frente','sentado'),('h','calca','frente','montado'),('h','calca','alto','montado')]+[('h','tunica',b,'parado') for b in('baixo','frente','alto')]+[('m','saia',b,'parado') for b in('baixo','frente','alto')]
    for v in vs: X,I,K,pt=monta(*v,corpo_);T.append(('-'.join(v[1:]),(X,I,K),leve[v[0]],pt))
    with Pool() as p: return dict(p.map(_peca,T,chunksize=1))
if __name__=='__main__':
    d=sys.argv[1];a=tudo(1500,620,230);print(sum(len(p[2]) for p in a.values()));grava(d+'/gente.bin',a);b=tudo(420,110,60);grava(d+'/gente-longe.bin',b)
    def m(*n):
        L=[];o=0
        for x in n: V,N,I,K,A,_=a[x];L.append((V[I].reshape(-1,3),N[I].reshape(-1,3),np.repeat(COR[K],3,0)**2.2*(.25+.75*A[I].reshape(-1,1))))
        return [np.concatenate(q) for q in zip(*L)]
    for i,n in enumerate([('calca-baixo-parado','cabeca-h','cabelo-h-curto'),('calca-frente-passo','cabeca-a','cabelo-a-crespo','barba-a'),('tunica-alto-parado','cabeca-h','cabelo-h-ralo','barba-h'),('saia-frente-parado','cabeca-m','cabelo-m-preso'),('calca-frente-sentado','cabeca-h','cabelo-h-longo')]):
        V,N,C=m(*n);J=np.arange(len(V)).reshape(-1,3);salva(f'sk/t{i}.glb',V,J,C,N);k=V[:,1]>.8;q=k[J].all(1);u=J[q].ravel();salva(f'sk/r{i}.glb',V[u],np.arange(len(u)).reshape(-1,3),C[u],N[u])
