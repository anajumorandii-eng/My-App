"""Peças de paisagem em maquete: terreno em camadas, mata, água em corte e bichos."""
from kit import *; import numpy as np, mathutils; from animais_util import *
V=Vector; R=random.Random(7)
def terreno(L,P,camadas,topo=lambda X,Y:0*X,x0=0,passo=.05,sem=1):
    """Bloco de solo cortado: cada camada é (fundo, material), contada a partir da superfície."""
    d0=0
    for i,(d1,m) in enumerate(camadas):
        f=lambda X,Y,Z:np.minimum(np.minimum(L-np.abs(X-x0)+.05*ruido3(X,Y,Z,1.2,sem),P-np.abs(Y)+.03*ruido3(X,Y,Z,1.6,sem+1)),np.minimum(topo(X,Y)-d0-(.09*ruido3(X,Y,0*Z,1.1,sem+i) if i else .03*ruido3(X,Y,Z,2,sem))-Z,Z-topo(X,Y)*(0 if i==len(camadas)-1 else 1)+d1+.09*ruido3(X,Y,0*Z,1.1,sem+i+1)))
        g=np.meshgrid(np.linspace(x0-L,x0+L,30),np.linspace(-P,P,12),indexing='ij'); h=topo(*g); h=h if hasattr(h,'max') else np.zeros(1)
        implicito(f,(x0-L-.15,-P-.15,(0 if i==len(camadas)-1 else h.min())-d1-.2),(x0+L+.15,P+.15,h.max()-d0+.2),passo,m,1); d0=d1
def lamina(P,m,w=.1,esp=.012):
    me=bpy.data.meshes.new('l'); me.from_pydata(P[0],[],P[1]); o=bpy.data.objects.new('l',me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=esp; s=o.modifiers.new('b','SUBSURF'); s.levels=s.render_levels=1; return liso(malha(liso(o)))
def tufo(m,n=11,h=.42,ab=.5):
    """Touceira de capim, pronta para ser copiada."""
    L=[]
    for k in range(n):
        a=R.uniform(0,6.28); H=h*R.uniform(.6,1.1); t=ab*R.uniform(.3,1); d=V((math.cos(a),math.sin(a),0)); n_=V((-d.y,d.x,0)); vs=[];fs=[]
        for i in range(6): u=i/5; c=d*(t*H*u*u)+V((0,0,H*(u-.25*t*u*u))); w=.022*(1-u**1.6)+.002; vs+=[c-n_*w,c+n_*w]
        fs=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(5)]; L.append(lamina((vs,fs),m[k%len(m)] if isinstance(m,list) else m,esp=.008))
    return junta(L)
def gramado(base,topo,L,P,n,x0=0,e=(.7,1.2),onde=lambda x,y:True):
    for k in range(n):
        x=x0+R.uniform(-L,L); y=R.uniform(-P,P)
        if onde(x,y): copia(base[k%len(base)],(x,y,float(topo(np.array(x),np.array(y)))-.02),(0,0,R.uniform(0,6)),R.uniform(*e))
def ramo(m,n=7,c=.20,w=.075,sp=.16):
    """Raminho de folhas; a copa é feita de centenas de cópias dele."""
    L=[]
    for k in range(n):
        a=k*2.4; e=R.uniform(.1,1.0); d=V((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e))); s=d.cross(V((0,0,1))).normalized(); q=s.cross(d); o=d*sp*.35; vs=[o]
        for u,g in((.25,.8),(.55,1),(.8,.6)): p=o+d*c*u-q*.03*u*u; vs+=[p-s*w*g,p+q*-.018,p+s*w*g]
        vs.append(o+d*c-q*.04); fs=[(0,1,2),(0,2,3),(1,4,5,2),(2,5,6,3),(4,7,8,5),(5,8,9,6),(7,10,8),(8,10,9)]; L.append(lamina((vs,fs),m,esp=.008))
    return junta(L)
def copa(c,r,esc,ms,base,n=150,sem=0,e=1):
    """Massa de folhas: miolo escuro e raminhos virados para fora."""
    o=bola(r,c,ms,esc,.22,1.7,sub=4,semente=sem); bpy.context.view_layer.update(); vs=[v for v in o.data.vertices if v.co.z>-r*esc[2]*.75]; R.shuffle(vs)
    for i,v in enumerate(vs[:n]): copia(base[i%len(base)],o.location+v.co*.96,(v.normal*.8+V((R.uniform(-.4,.4),R.uniform(-.4,.4),.35))).to_track_quat('Z','Y').to_euler(),R.uniform(.75,1.25)*e)
def tronco(P,r,m,n=8,ponta=.45): P=curva(P,n); N=len(P)-1; return tubo(P,r,m,8,[1.45-.45*min(1,i/(N*.18)) if i<N*.18 else 1-(1-ponta)*(i/N-.18)/.82 for i in range(N+1)])
def arvore(p,h,mt,mf,base,larg=.9,sem=0,n=120,galhos=5,r=.12,e=1,copas=None,miolo=None):
    Q=random.Random(sem); p=V(p); t=p+V((Q.uniform(-.12,.12),0,h)); tronco([p-V((0,0,.08)),p.lerp(t,.35)+V((Q.uniform(-.08,.08),0,0)),p.lerp(t,.7)+V((Q.uniform(-.08,.08),0,0)),t],r,mt)
    for k in range(5): a=k*1.26+sem; tubo([p+V((0,0,.22)),p+V((math.cos(a)*r*1.4,math.sin(a)*r*1.4,.05)),p+V((math.cos(a)*r*3,math.sin(a)*r*3,-.05))],r*.42,mt,4,[1.2,1,.4])
    for k in range(galhos):
        a=k*2.4+sem; q=p.lerp(t,.55+.4*k/galhos); f=t+V((math.cos(a)*larg*.62,math.sin(a)*larg*.45,Q.uniform(-.05,.35)*larg)); tronco([q,q.lerp(f,.5)+V((0,0,-.03)),f],r*.42,mt,5,.35)
        copa(f,larg*Q.uniform(.44,.58),(1.15,1,.72),miolo or mf[k%len(mf)],base,n//galhos*2,k+sem,e)
    copa(t+V((0,0,larg*.38)),larg*.66,(1.1,1,.75),miolo or mf[0],base,n//2,9+sem,e)
def raizes(x,y,z,n,prof,m,r=.045,larg=1.2):
    for k in range(n):
        s=(k+.5)/n*2-1; P=[(x,y,z)]
        for j in range(1,6): u=j/5; P.append((x+s*larg*u**.8+R.uniform(-.07,.07),y-.01*j,z-prof*u*(1-.45*abs(s))+R.uniform(-.05,.05)))
        tubo(P,r,m,4,[1.3-1.1*i/5 for i in range(6)])
        for q in P[2:5]: tubo([q,(q[0]+R.uniform(-.2,.2),y-.03,q[2]-.12),(q[0]+R.uniform(-.3,.3),y-.02,q[2]-.26)],r*.35,m,2,[1,.8,.3])
def campo(prims,k): return lambda X,Y,Z:__import__('functools').reduce(lambda a,b:funde(a,b,k),[cone(X,Y,Z,*p[1:]) if p[0]=='c' else elip(X,Y,Z,*p[1:]) for p in prims])
def bicho(prims,p,e,m,k=.06,passo=.022,vira=1,rel=.012,rot=0):
    """Animal por volumes fundidos: ('c',a,b,ra,rb) membro, ('e',centro,raios) massa. Olha para -x; vira=-1 espelha."""
    f=campo(prims,k); q=np.array([[min(a[1][i]-a[3],a[2][i]-a[4]) if a[0]=='c' else a[1][i]-a[2][i] for i in range(3)] for a in prims]).min(0)-.08; w=np.array([[max(a[1][i]+a[3],a[2][i]+a[4]) if a[0]=='c' else a[1][i]+a[2][i] for i in range(3)] for a in prims]).max(0)+.08
    o=implicito(lambda X,Y,Z:f(X,Y,Z)+rel*ruido3(X,Y,Z,6,3),tuple(q),tuple(w),passo,m,2); o=malha(o); 
    if vira<0: o.data.transform(mathutils.Matrix.Scale(-1,4,(1,0,0))); o.data.flip_normals()
    o.location=p; o.scale=(e,e,e); o.rotation_euler=(0,0,rot); return o
def olho(p,r,m,b=None): bola(r,p,m,sub=3); (bola(r*.3,V(p)+V((-r*.3,-r*.8,r*.35)),b,sub=2) if b else None)
def nuvem(c,w,m,sem=0,h=.34,reta=True):
    Q=random.Random(sem); L=[('e',(Q.uniform(-w,w)*.8,Q.uniform(-.2,.2),Q.uniform(-.05,.18)),(Q.uniform(.28,.5)*w*.75,.42*w*.7,Q.uniform(.7,1.15)*h)) for _ in range(9)]+[('e',(0,0,0),(w,.45*w,h*.7))]; f=campo(L,.12)
    o=implicito(lambda X,Y,Z:np.minimum(f(X,Y,Z)+.07*ruido3(X,Y,Z,2.6,sem),Z+h*.55 if reta else 9),(-w*1.8,-w,-h*2),(w*1.8,w,h*2.4),.045,m,3); o.location=c; return o
def fumo(c,w,m,sem=0,h=.6):
    """Rolo de fumaça: gomos redondos, menores na borda."""
    Q=random.Random(sem); L=[]
    for k in range(17): a=k*2.4; d=(k/17)**.6; L.append(('e',(math.cos(a)*d*w,Q.uniform(-.2,.2)*w,math.sin(a)*d*w*h),(r:=w*Q.uniform(.34,.46)*(1.15-.45*d),r,r)))
    f=campo(L,.05*w+.01); o=implicito(lambda X,Y,Z:f(X,Y,Z)+.03*w*ruido3(X,Y,Z,3/w,sem),(-w*1.6,-w,-w*1.4),(w*1.6,w,w*1.4),max(.02,w*.055),m,2); o.location=c; return o
def peixe(p,e,m,mn,mo,vira=1,alto=1,rot=0,listra=None):
    p=V(p); o=bola(1,(0,0,0),m,sub=5)
    for v in o.data.vertices: x=v.co.x; h=.36*alto*(max(0,1-abs(x+.12)**2.3))**.62*(1-.30*max(0,x))+.05; q=math.hypot(v.co.y,v.co.z) or 1; v.co.z=v.co.z/q*h*(1 if abs(x)<.999 else .3); v.co.y=v.co.y/q*h*.52
    L=[o]
    def nad(C): L.append(lamina(([(x,0,z) for x,z in C],[tuple(range(len(C)))]),mn,esp=.03))
    nad([(.92,.05),(1.12,.22),(1.42,.40),(1.30,.12),(1.28,-.02),(1.32,-.16),(1.42,-.40),(1.12,-.22),(.92,-.05)]); nad([(-.35,.33*alto),(-.15,.56*alto),(.25,.50*alto),(.5,.24*alto),(.1,.28*alto)]); nad([(.1,-.30*alto),(.25,-.52*alto),(.5,-.42*alto),(.5,-.20*alto)]); L.append(bola(.06,(-.66,-.115,.06),mo,sub=2)); L.append(lamina(([(-.34,-.19,-.04),(-.1,-.27,-.16),(.02,-.24,-.05),(-.1,-.22,.02)],[(0,1,2,3)]),mn,esp=.02))
    o=junta(L); o=copia(o,p,(0,rot,0 if vira>0 else math.pi),e); return o
def mol(t,p,M,e=1,a=0,b=None):
    """Molécula de bolas: CO₂, O₂, N₂, H₂O, NH₄."""
    d=V((math.cos(a),0,math.sin(a))); n=V((-d.z,0,d.x)); p=V(p); A={'co2':[('C',0,0,.13),('O',.19,0,.115),('O',-.19,0,.115)],'o2':[('O',.09,0,.12),('O',-.09,0,.12)],'n2':[('N',.09,0,.12),('N',-.09,0,.12)],'h2o':[('O',0,0,.13),('H',.12,.09,.075),('H',-.12,.09,.075)],'nh4':[('N',0,0,.13),('H',.14,.05,.07),('H',-.14,.05,.07),('H',0,-.15,.07)],'no3':[('N',0,0,.11),('O',.15,.09,.11),('O',-.15,.09,.11),('O',0,-.17,.11)]}[t]
    for k,x,z,r in A: bola(r*e,p+(d*x+n*z)*e,M[k],sub=4)
def atomos(): return {k:T('at'+k,a,b,3,rel=.08,verniz=1,rug=.2) for k,a,b in(('C','#2a2c34','#5a5e6c'),('O','#b81c1c','#ff6a58'),('N','#2a4ab8','#7aa0ff'),('H','#c8ccd4','#ffffff'))}
def verdes(): return [T('fa','#2f6a1c','#86c448',4,rel=.3,verniz=.5),T('fb','#457f26','#a4d860',4,rel=.3,verniz=.5),T('fc','#24562a','#6cb060',4,rel=.3,verniz=.5)]
def solos(): return dict(hu=T('hu','#2a1a10','#5a3c26',4,rel=.95,sss=.05,verniz=.05,fino=20),te=T('te','#5a3218','#a8683c',4,rel=.95,sss=.05,verniz=.05,fino=20),ar=T('ar','#a87c48','#e4c48c',4,rel=.9,sss=.05,verniz=.05,fino=26),ro=T('ro','#4a4c50','#a0a29c',3,rel=.9,sss=.03,verniz=.12,fino=14),rv=T('rv','#3f6a1c','#8cc048',6,rel=.8,sss=.2,verniz=.1,fino=30))
def pedras(n,L,y,z0,z1,m,x0=0,r=(.05,.16)):
    for k in range(n): bola(R.uniform(*r),(x0+R.uniform(-L,L),y,R.uniform(z0,z1)),m,(1.2,.6,.85),.28,1.6,sub=3,semente=k%9)
