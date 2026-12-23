import json,struct,io,sys,os,numpy as np
from PIL import Image,ImageFilter
from ext import loc
from cab import comp
from gente import reduz
from assa import fecha,ao,grava
from scipy.spatial import cKDTree
CT={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def le(f):
    if f.endswith('.glb'): b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);B=b[28+n:]
    else: j=json.load(open(f));B=open(os.path.join(os.path.dirname(f),j['buffers'][0]['uri']),'rb').read()
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];c=NC[a['type']];t=CT[a['componentType']];o=v.get('byteOffset',0)+a.get('byteOffset',0);z=c*np.dtype(t).itemsize;s=v.get('byteStride',0) or z
        return np.stack([np.frombuffer(B,t,c,o+k*s) for k in range(a['count'])]) if s!=z else np.frombuffer(B,t,a['count']*c,o).reshape(-1,c)
    G={}
    def walk(i,M):
        G[i]=M@loc(j['nodes'][i])
        for k in j['nodes'][i].get('children',[]): walk(k,G[i])
    for r in j['scenes'][0]['nodes']: walk(r,np.eye(4))
    ims={}
    def im(m):
        t=j['materials'][m].get('pbrMetallicRoughness',{}).get('baseColorTexture');
        if t is None: t=j['materials'][m].get('extensions',{}).get('KHR_materials_pbrSpecularGlossiness',{}).get('diffuseTexture')
        if t is None: return None
        q=j['images'][j['textures'][t['index']]['source']]
        k=id(q)
        if k not in ims: ims[k]=np.asarray((Image.open(os.path.join(os.path.dirname(f),q['uri'])) if 'uri' in q else Image.open(io.BytesIO(B[j['bufferViews'][q['bufferView']]['byteOffset']:][:j['bufferViews'][q['bufferView']]['byteLength']]))).convert('RGB').resize((512,512)).filter(ImageFilter.GaussianBlur(3)))/255.
        return ims[k]
    out=[]
    for i,nd in enumerate(j['nodes']):
        if 'mesh' not in nd or i not in G: continue
        for p in j['meshes'][nd['mesh']]['primitives']:
            A=p['attributes'];X=np.c_[acc(A['POSITION']),np.ones(len(acc(A['POSITION'])))]
            if 'skin' in nd:
                s=j['skins'][nd['skin']];ib=acc(s['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1);M=np.stack([G[k]@ib[q] for q,k in enumerate(s['joints'])]);W=acc(A['WEIGHTS_0']).astype(float);W/=W.sum(1,keepdims=True)+1e-9;X=np.einsum('vk,vkab,vb->va',W,M[acc(A['JOINTS_0']).astype(int)],X)[:,:3]
            else: X=(X@G[i].T)[:,:3]
            I=acc(p['indices']).reshape(-1,3).astype(int);m=j['materials'][p['material']];t=im(p['material']);U=acc(A['TEXCOORD_0']) if 'TEXCOORD_0' in A else None
            C=np.full((len(X),3),.6) if t is None or U is None else t[(np.clip(U[:,1]%1,0,.999)*512).astype(int),(np.clip(U[:,0]%1,0,.999)*512).astype(int)]
            out.append((m['name'],j['meshes'][nd['mesh']]['name'],X,I,C))
    return out
def solda(X,I,C,e=None):
    e=e or np.ptp(X,0).max()/2e4;_,ix,inv=np.unique(np.round(X/e),axis=0,return_index=True,return_inverse=True);I=inv.ravel()[I];I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])];return X[ix],I,C[ix]

PELO,CRINA,COURO,CASCO,CHIFRE,MADEIRA,VELA,CORDA=range(8)
V='sk/%s.glb'
def junta(ps):
    X=[];I=[];K=[];C=[];o=0
    for x,i,k,c in ps: X.append(x);I.append(i+o);K.append(k);C.append(c);o+=len(x)
    return tuple(map(np.concatenate,(X,I,K,C)))
def menor(X,I,C,k,alvo):
    X,I,C=solda(X,I,C);A,B,_=reduz(X,I,np.zeros(len(I),int),alvo,3)
    if len(B)>alvo*1.15: A,B,_=reduz(X,I,np.zeros(len(I),int),alvo,7)
    # Costuras e peças soltas travam a redução: junta vértices vizinhos numa grade cada vez mais larga.
    for d in (300,120,60):
        if len(B)<=alvo*1.6: break
        x,i,_=solda(X,I,C,np.ptp(X,0).max()/d);i=i[np.unique(np.sort(i,1),axis=0,return_index=True)[1]]
        if len(i)>8: A,B,_=reduz(x,i,np.zeros(len(i),int),alvo,7)
    _,q=cKDTree(X).query(A,k=min(4,len(X)));return A,B,np.full(len(B),k),C[q].mean(1)
def gira(X,de): # a cabeça passa a olhar para +x
    return {'+x':X,'-x':X*[-1,1,-1],'+z':np.c_[X[:,2],X[:,1],-X[:,0]],'-z':np.c_[-X[:,2],X[:,1],X[:,0]]}[de]
def faz(nome,esc_):
    t=esc_
    if nome=='cavalo':
        ps=[]
        for a,b,X,I,C in le(V%'527c570af430404ba8458d473db8cc20'):
            if a=='Horse': ps.append(menor(X,I,C,PELO,int(1300*t)))
            elif a=='Hair': ps.append((*solda(X,I,C)[:2],np.full(len(solda(X,I,C)[1]),CRINA),solda(X,I,C)[2]))
            else: ps.append(menor(X,I,C,COURO,int(420*t)))
        d,alt,cor=('-x',.78,1)
    if nome=='boi':
        ps=[];R={'horns':(CHIFRE,60),'tail_hair':(CRINA,40),'nose':(CRINA,24),'Skin':(PELO,1000),'hoofs':(CASCO,90)}
        for a,b,X,I,C in le(V%'d0f2ff31252a4c9cb084b1ac3a2e4d8b'):
            if a in R: ps.append(menor(X,I,C*0+.5,R[a][0],max(12,int(R[a][1]*t))))
        d,alt,cor=('+x',.66,0)
    if nome=='camelo':
        ps=[menor(X,I,C,PELO,int(1300*t)) for a,b,X,I,C in le(V%'4431e22e592c4cf1a126c11c3771a811') if a=='01BaseCamel'];d,alt,cor=('+z',.86,1)
    if nome=='ovelha':
        ps=[menor(X,I,C,PELO,int(700*t)) for a,b,X,I,C in le(V%'6d103dd6847b4b0baf0807294b186054')];d,alt,cor=('+z',.33,1)
    if nome=='caravela':
        ps=[];M=le('phs/dutch_ship_medium.gltf' if nome=='nau' else V%'c9819a0e8a57429f888b74978219fb7a');tam=max(np.ptp(np.concatenate([m[2] for m in M]),0))
        for a,b,X,I,C in M:
            X,I,C=solda(X,I,C);n=a.split('_')[-1]
            if n in('sails','Sail'): ps.append(menor(X,I,C,VELA,int(420*t)))
            elif n in('hull','Hull','Poopdeck'): ps.append(menor(X,I,C,MADEIRA,int({'hull':1700,'Hull':1300,'Poopdeck':900}[n]*t)))
            else:
                k,l=comp(X,I);pecas=[]
                for q in range(k):
                    m=l[I[:,0]]==q
                    if m.sum()<4: continue
                    p=X[np.unique(I[m])];e=np.ptp(p,0);
                    if max(e)<.13*tam: continue
                    w=np.linalg.svd(p-p.mean(0),full_matrices=False)[1]/len(p)**.5
                    grosso=w[1]*2.8
                    if n!='rigging' and grosso<.004*tam and t<1: continue
                    pecas.append((max(e)*max(grosso,.002*tam)**.5,m,grosso))
                pecas.sort(key=lambda z:-z[0])
                for _,m,grosso in pecas[:int(90*t)]:
                    i=I[m];g=X[i];c=g.reshape(-1,3).mean(0);v=np.linalg.svd(g.reshape(-1,3)-c,full_matrices=False)[2][0];z=(g.reshape(-1,3)-c)@v
                    # corda ou mastro quase reto vira um prisma de três ou seis lados; o resto é simplificado
                    r=np.linalg.norm(g.reshape(-1,3)-c-z[:,None]*v,axis=1);lado=np.percentile(r,75)
                    if lado<.035*np.ptp(z):
                        n_=3 if grosso<.006*tam else 6;u=np.cross(v,[.3,.2,.9]);u/=np.linalg.norm(u);w=np.cross(v,u);a=np.arange(n_)*2*np.pi/n_;anel=np.outer(np.cos(a),u)+np.outer(np.sin(a),w);lado=min(lado,.012*tam);P=np.r_[c+z.min()*v+anel*lado,c+z.max()*v+anel*lado];J=[[q,(q+1)%n_,q+n_] for q in range(n_)]+[[(q+1)%n_,(q+1)%n_+n_,q+n_] for q in range(n_)]
                        ps.append((P,np.array(J),np.full(len(J),CORDA if grosso<.006*tam else MADEIRA),np.full((len(P),3),C[np.unique(i)].mean())))
                    else: ps.append(menor(X,i,C,MADEIRA,max(6,int(min(m.sum(),60*t)))))
        d,alt,cor=(('+x' if nome=='nau' else '+z'),2.1,1)
    X,I,K,C=junta(ps);X=gira(X,d);X=X-[(X[:,0].max()+X[:,0].min())/2,X[:,1].min(),0];X[:,2]-=np.median(X[:,2]);X*=alt/X[:,1].max()
    L=C@[.3,.55,.15];tom=np.ones(len(X))
    for r in np.unique(K):
        v=np.unique(I[K==r]);tom[v]=np.clip(L[v]/np.percentile(L[v],82),.3,1) if cor else 1
    # vela e crina são panos de uma face só: o avesso sumia
    m=np.isin(K,(VELA,CRINA) if nome!='boi' else (VELA,));A,N,J,Q=fecha(X,I,K);A2,N2,J2,Q2=fecha(X,I[m][:,::-1],K[m]) if m.any() else (A[:0],N[:0],J[:0],Q[:0]);J=np.r_[J,J2+len(A)];A=np.r_[A,A2+N2*.002];N=np.r_[N,N2];Q=np.r_[Q,Q2];print(nome,t,{int(r):int((Q==r).sum()) for r in np.unique(Q)},flush=True);oc=J[np.isin(Q,(MADEIRA,VELA))] if nome in('nau','caravela') else J;o=ao(A,N,A[oc][::1+len(oc)//2500],12 if len(J)>2500 else 20,.12*alt);_,q=cKDTree(X).query(A);T=tom[q]
    s=1.4/np.abs(A).max();return A*min(1,s),N,J,Q,np.clip(o*T,0,1),{'d':[1/min(1,s),0,0],'e':[0,0,0]}
if __name__=='__main__':
    from multiprocessing import Pool
    from glb import salva
    N=['cavalo','boi','camelo','ovelha','caravela'];W=[(n,t) for t in(1,.3) for n in N]
    with Pool(3) as p: R=p.starmap(faz,W,chunksize=1)
    for (n,t),r in zip(W,R): print(n,t,len(r[2]),r[0].min(0).round(2),r[0].max(0).round(2),r[5]['d'][0])
    os.makedirs('sk/b',exist_ok=True)
    CO=np.array([[.45,.3,.2],[.08,.06,.05],[.5,.28,.12],[.2,.17,.15],[.7,.65,.5],[.45,.3,.18],[.9,.85,.72],[.3,.25,.2]])
    for (n,t),r in zip(W,R):
        c=np.zeros((len(r[0]),3));
        for k in range(3): c[r[2][:,k]]=CO[r[3]]
        salva(f'sk/b/{n}{0 if t==1 else 1}.glb',r[0],r[2],c*r[4][:,None],r[1])
    grava('out/bichos.bin',{n:r for (n,t),r in zip(W,R) if t==1});grava('out/bichos-longe.bin',{n:r for (n,t),r in zip(W,R) if t<1})
