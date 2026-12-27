from kit import *; import sys, numpy as np
# a mesma enzima em três momentos: aberta, ajustada ao substrato e soltando os produtos
q=sys.argv[-1]; limpa(); en=tecido('en','#2c6f86','#93d0d6',4,.4,.35,fino=16,verniz=.3); si=tecido('si','#b9822a','#ffdc8c',4,.3,.35,verniz=.5); s1=tecido('s1','#b2402f','#fb9b7f',4,.25,.35,verniz=.6); s2=tecido('s2','#c78a1f','#ffdf86',4,.25,.35,verniz=.6)
if q=='desnaturada':
    R=random.Random(12); P=[]; p=Vector((-3,0,.3)); d=Vector((1,0,0))
    for i in range(230):
        P.append(p.copy()); d=(d*.80+Vector((R.gauss(0,.42),R.gauss(0,.42),R.gauss(0,.42)))+Vector((-p.x*.045+.06*math.sin(i*.09),-p.y*.13,-p.z*.10))).normalized(); q2=p+d*.21
        for x in P[:-2]:
            if (q2-x).length<.40: q2+=(q2-x).normalized()*(.40-(q2-x).length)*.7
        p=q2
    tubo(P,.13,en,5)
    for i in range(0,230,2): bola(.20,P[i],si if 96<i<128 else en,ondula=.18,sub=4,semente=i)
    estudio((.8,-10,2.8),(0,0,0),60); rende('enzima-desnaturada',1300,800); sys.exit()
ab={'aberta':.30,'ajustada':.02,'produtos':.30}[q]
def campo(X,Y,Z):
    a=np.sqrt((X/1.75)**2+(Y/1.25)**2+((Z+.75)/1.1)**2); b=np.sqrt(((X+1.2+ab*.8)/.88)**2+(Y/1.1)**2+((Z-.65)/1.05)**2); c=np.sqrt(((X-1.2-ab*.8)/.88)**2+(Y/1.1)**2+((Z-.60)/1.0)**2); k=7
    f=np.log(np.exp(k*(1-a))+np.exp(k*(1-b))+np.exp(k*(1-c)))/k+.10*ruido3(X,Y,Z,1.5,4)
    # a fenda abre para cima e para a frente; o fundo fica, e nele se vê o sítio
    return np.minimum(f,(np.sqrt((X/(.78+ab))**2+((Y+.75)/1.35)**2+((Z-.75)/(.95+.1*ab))**2)-1)*.8)
# superfície de proteína: cada gomo é um aminoácido, e os dourados são os do sítio ativo
o=implicito(campo,(-3,-1.8,-2.3),(3,1.8,2.3),.07,en,2); R=random.Random(5); vs=[v.co.copy() for v in o.data.vertices]; R.shuffle(vs)
G=[bola(.17,(0,0,-50-k),m,ondula=.12,sub=3,semente=k) for k,m in enumerate((en,si))]; L=[]; cel={}
for p in vs:
    k=tuple(int(math.floor(x/.21)) for x in p)
    if any((p-q).length<.205 for dx in(-1,0,1) for dy in(-1,0,1) for dz in(-1,0,1) for q in cel.get((k[0]+dx,k[1]+dy,k[2]+dz),())): continue
    cel.setdefault(k,[]).append(p); L.append(p)
for p in L:
    fenda=(p.x/(.86+ab))**2+((p.y+.75)/1.46)**2+((p.z-.75)/(1.05+.1*ab))**2<1.05
    copia(G[1 if fenda else 0],p,(R.random()*6,R.random()*6,0),R.uniform(.78,1.0) if fenda else R.uniform(.9,1.3))
z={'aberta':2.35,'ajustada':.62,'produtos':1.9}[q]; ds=.62 if q=='produtos' else 0
def pedaco(x,m,s,dz=0,gi=0):
    bola(.40,(x,-.35,z+dz),m,(1.05,.95,1.0),.12,1.8,5,s); bola(.22,(x+(.32 if s==2 else -.32),-.45,z+dz-.18),m,ondula=.12,sub=4,semente=s+4); bola(.20,(x*1.05,-.48,z+dz+.34),m,ondula=.12,sub=4,semente=s+8)
G={}
with grupo(G,'coral'): pedaco(-.34-ds*.55,s1,1,.42 if ds else 0)
with grupo(G,'ouro'): pedaco(.34+ds,s2,2,.72 if ds else 0)
estudio((1.0,-9,2.8),(0,0,.3),60); rende('enzima-'+q,1160,1060,pecas=G if q!='ajustada' else None)
