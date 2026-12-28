from kit import *; import sys, numpy as np
# as ervilhas de Mendel e a cor do pelo: flor, vagem, folículo e pele
q=sys.argv[-1]; R=random.Random(8); limpa(); G={}
ver=tecido('ver','#3f7a34','#a4d47a',3,.4,.45,fino=24,veio=('#2f5f28',6,.02),verniz=.35); hs=tecido('hs','#5a8f42','#b8dc8c',3,.3,.45,verniz=.3)
def folhao(S,m,nu=34,nv=27,esp=.02):
    """Lâmina de pétala a partir de S(u,v) → ponto."""
    V=[S(i/(nu-1),2*j/(nv-1)-1) for i in range(nu) for j in range(nv)]; Q=[(i*nv+j,i*nv+j+1,(i+1)*nv+j+1,(i+1)*nv+j) for i in range(nu-1) for j in range(nv-1)]
    me=bpy.data.meshes.new('p'); me.from_pydata(V,[],Q); me.update(); o=bpy.data.objects.new('p',me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=esp; s=o.modifiers.new('u','SUBSURF'); s.levels=s.render_levels=1; return liso(o)
def flor(c,e,m,seed,giro=0):
    """Flor de ervilha: estandarte atrás, duas asas e a quilha fechada na frente."""
    est,asa,qui,vn=m; c=Vector(c); rz=lambda p:Vector((p.x*math.cos(giro)-p.z*math.sin(giro),p.y,p.x*math.sin(giro)+p.z*math.cos(giro)))*e+c; q_=Vector((seed*3.1,seed*1.7,0)); nz=lambda u,v,k:noise.noise(Vector((u*k,v*k,0))+q_)
    def E(u,v):
        w=1.55*math.sin(min(1,u*1.02)*math.pi*.80+.10)**.75*(.35+.65*min(1,u*2.2)); z=-.55+2.05*u-.30*abs(v)**2.2*u-.22*u**6*max(0,1-abs(v)*5); a=abs(v)
        return rz(Vector((v*w,.30+.55*u*u*(.3+a)-.55*u*(1-a)*.5+.10*nz(u*1.2,v*1.2,2.4)*(u+a)+.05*math.sin(v*13+seed)*u**3,z+.08*nz(u,v,3)*u)))
    folhao(E,est)
    for k in range(-5,6): tubo([E(u,k*.155*(.5+.5*u))+Vector((0,-.022*e,0)) for u in(.12,.3,.5,.7,.84)],.011*e,vn,2,[1.5,1.2,1,.7,.3])
    for s in(-1,1):
        def A(u,v):
            w=.55*math.sin(math.pi*u**.8*.93+.12)**.8; y=-.50-.42*math.sin(math.pi*u*.8)-.18*(1-v*v)+.07*nz(u+s,v,2.6); return rz(Vector((s*(.10+.62*u+.26*v*w*1.1),y+.35*u*u,-.42+.62*u**1.2-w*v*.95+.05*nz(u,v+s,4))))
        folhao(A,asa); 
        for k in(-.5,-.15,.2,.55): tubo([A(u,k)+Vector((0,-.02*e,0)) for u in(.1,.35,.6,.85)],.008*e,vn,2,[1.4,1.1,.8,.3])
    o=bola(1,(0,0,0),qui,(.20,.50,.34),.05,1.5,sub=5,semente=seed); o.location=rz(Vector((0,-.72,-.38))); o.scale=(e,e,e); o.rotation_euler=(.5,-giro,0)
    # cálice, pedúnculo e gavinha
    for k in range(5): a=-2.5+k*.48; tubo([rz(Vector((0,.05,-.62))),rz(Vector((math.sin(a+1.55)*.30,-.12,-.60+.05*k%2))),rz(Vector((math.sin(a+1.55)*.55,-.22,-.40-.12*abs(k-2))))],.10*e,ver,4,[1.3,1,.15])
    bola(.24*e,rz(Vector((0,.05,-.68))),ver,(1,1,.9),.06,sub=4)
    return rz
PET={'roxa':(tecido('r1','#6a2f8c','#c890e0',2.2,.25,.5,fino=30,verniz=.25),tecido('r2','#4f1f70','#a060c4',3,.25,.45,fino=30,verniz=.3),tecido('r3','#b48ac8','#f0dcf4',3,.2,.5,verniz=.3),tecido('r4','#431a60','#6a3a88',4,.2,.3)),
     'branca':(tecido('b1','#d8cfae','#fffdf0',2.2,.25,.6,fino=30,verniz=.25),tecido('b2','#e0d8ba','#fffef6',3,.25,.6,fino=30,verniz=.3),tecido('b3','#c4cf9a','#f0f6d4',3,.2,.5,verniz=.3),tecido('b4','#b8ac80','#d8ceA8',4,.2,.3))}
def haste(c,e,rz,seed):
    RR=random.Random(seed); tubo([rz(Vector(p)) for p in((0,.06,-.75),(.05,.10,-1.15),(-.04,.10,-1.6),(.06,.10,-2.05))],.065*e,ver,5)
    for s in(-1,1):
        d=Vector((s*.86,-.12,-.34)); 
        def L(u,v): w=.40*math.sin(math.pi*u**.8)**.8; return rz(Vector((d.x*u*1.45+v*w*.36*s*-.4,.02+d.y*u+.10*abs(v)*w*2-.12*u*u,-1.18+d.z*u*.6+v*w+.18*math.sin(u*3))))
        folhao(L,ver,22,13,.018); tubo([L(u,0)+Vector((0,-.02*e,0)) for u in(0,.3,.6,.95)],.018*e,hs,3,[1.3,1,.7,.2])
    s=RR.choice((-1,1)); tubo([rz(Vector((s*(.05+.10*t+.16*math.sin(t*1.9)*t*.22),-.05-.02*t,-1.55-.05*t+.20*math.cos(t*1.9)*t*.16))) for t in[k*.35 for k in range(18)]],.020*e,hs,3)
def ervilha(r,p,m,rug,sem):
    o=bola(r,p,m,(1,.98,.97),.015 if not rug else .05,1.6,sub=6,semente=sem,pregas=.46 if rug else 0); return o
AM=tecido('AM','#d8a81c','#fff07a',2.4,.22,.5,fino=34,verniz=.7,rug=.3); VE=tecido('VE','#4f8a2f','#b4e07c',2.4,.22,.5,fino=34,verniz=.7,rug=.3)
if q=='cruza':
    with grupo(G,'roxa'): haste(0,1.25,flor((-2.02,0,.5),1.25,PET['roxa'],1,.06),1)
    with grupo(G,'branca'): haste(0,1.25,flor((2.02,0,.5),1.25,PET['branca'],2,-.06),4)
    po=tecido('po','#d08a1c','#ffdc84',6,.4,.3)
    with grupo(G,'polen'):
        for k in range(9): t=k/8; bola(.055+.02*math.sin(k*2),(-1.25+2.5*t,-1.6,.15+.55*math.sin(math.pi*t)),po,ondula=.2,freq=4,sub=3,semente=k)
    estudio((.6,-13,1.4),(0,0,0),60); luz((0,-6,4),(0,0,0),190,(1,.95,.88),3); rende('ervilha-cruza',1240,900,pecas=G)
elif q=='f2':
    for i,(x,z,c) in enumerate(((-1.8,1.75,'roxa'),(1.8,1.75,'roxa'),(-1.8,-2.0,'roxa'),(1.8,-2.0,'branca'))):
        with grupo(G,'f%d'%i): haste(0,1.0,flor((x,0,z+.35),1.0,PET[c],i+3,(.08,-.08,.05,-.05)[i]),i+2)
    estudio((.6,-14,1.4),(0,0,0),60); luz((0,-7,4),(0,0,0),200,(1,.95,.88),3); rende('ervilha-f2',1100,1100,pecas=G)
elif q=='vagens':
    va=tecido('va','#4f8a3a','#b0dc80',2.4,.35,.45,fino=22,veio=('#3a6a2c',5,.018),verniz=.4); vi=tecido('vi','#a8c878','#eefac8',2.4,.3,.6,fino=24,verniz=.45); tab=['AL AL AL AL','AL AR AL AR','AL AL VL VL','AL AR VL VR']
    for i,l in enumerate(tab):
        z=2.4-1.6*i; a=0
        def f(X,Y,Z,k=1.):
            t=X/3.35; w=.74*k*np.clip(1-np.abs(t)**3.2,0,None)**.55; cz=.10*np.cos(X*1.1)+.16*t*t; return w-np.sqrt((Z-cz)**2+(Y*1.05)**2)+.03*np.cos(X*3.9)
        casca=lambda X,Y,Z:np.minimum(np.minimum(f(X,Y,Z),.075-f(X,Y,Z)),Y+.10+.05*np.cos(X*2+i))
        o=implicito(casca,(-3.5,-.4,-1),(3.5,1,1),.034,va,4); o.location=(0,0,z); o=implicito(lambda X,Y,Z:np.minimum(np.minimum(f(X,Y,Z)-.07,.05-f(X,Y,Z)+.07),Y+.06),(-3.5,-.4,-1),(3.5,1,1),.034,vi,3); o.location=(0,0,z)
        tubo([(-3.3,.05,z+.18),(-3.65,.05,z+.24),(-3.95,.02,z+.42)],.075,ver,5,[1,1,.8]); tubo([(3.3,.05,z+.18),(3.6,.02,z+.26),(3.75,0,z+.38)],.04,ver,4,[1,.7,.2])
        for j,g in enumerate(l.split()):
            x=-2.22+j*1.48
            with grupo(G,g.lower()): ervilha(.60,(x,-.12,z+.02),AM if g[0]=='A' else VE,g[1]=='R',i*4+j)
            tubo([(x,.35,z+.45),(x+.03,.30,z+.66)],.05,vi,4)
    estudio((.5,-15,1.6),(0,0,0),60); luz((0,-7,4),(0,0,0),220,(1,.95,.88),3.5); rende('ervilha-vagens',1160,1080,pecas=G)
elif q=='pelos':
    ep=tecido('ep','#c98a6a','#f8d4b4',3,.45,.5,fino=26,veio=('#a86a50',7,.03)); de=tecido('de','#d99a8a','#fbd8c8',2,.5,.55,fino=18,verniz=.3); gd=tecido('gd','#e0b050','#fff0b8',4,.3,.5,verniz=.6); bu=tecido('bu','#b85a5a','#f4a898',4,.4,.45,veio=('#8f3a3a',7,.03)); ba=tecido('ba','#d8a890','#fbe4d0',4,.35,.5,fino=26); va=tecido('va','#a02a28','#e87a68',5,.4,.4); mc=tecido('mc','#6a4a8a','#c4a4e0',5,.3,.4)
    PE={'preto':(tecido('p1','#17120f','#4a3c34',3,.35,.1,fino=30,verniz=.6,rug=.3),tecido('g1','#0d0a09','#2c221d',5,.2,.1,verniz=.6),1.0),'chocolate':(tecido('p2','#4a2412','#9a5a34',3,.35,.2,fino=30,verniz=.6,rug=.3),tecido('g2','#4f2410','#8a4a24',5,.2,.2,verniz=.6),.8),'amarelo':(tecido('p3','#c08a3a','#f8dc98',3,.35,.4,fino=30,verniz=.6,rug=.3),tecido('g3','#d08a2a','#ffc860',5,.2,.3,verniz=.6),.30)}
    co=tecido('co','#c8b090','#fbecd0',3,.3,.5,fino=26)
    X0=(-2.3,0,2.3); sup=lambda X,Y:.12*np.sin(X*1.7)+.05*np.sin(X*5+Y*3)
    def buraco(X,Y,Z): return np.min([np.hypot(X-x,Y*1.0)-(.50+.24*np.exp(-((Z+2.25)/.45)**2)) for x in X0],axis=0)
    base_=lambda X,Y,Z:np.minimum(np.minimum(3.6-np.abs(X),1.25-np.abs(Y-1.2)),buraco(X,Y,Z))
    implicito(lambda X,Y,Z:np.minimum(base_(X,Y,Z),np.minimum(-.42+sup(X,Y)*1.5+.07*np.sin(X*7)-Z,Z+3.0+.08*np.sin(X*2))),(-3.6,-.1,-3.1),(3.6,2.45,.1),.045,de,2); implicito(lambda X,Y,Z:np.minimum(base_(X,Y,Z),np.minimum(sup(X,Y)-Z,Z-(-.44+sup(X,Y)*1.5+.07*np.sin(X*7)))),(-3.6,-.1,-.8),(3.6,2.45,.25),.036,ep,2)
    for x,n in zip(X0,PE):
        fio,gr,dens=PE[n]
        implicito(lambda X,Y,Z:np.minimum(np.minimum((r:=np.hypot(X-x,Y))-(.36+.24*np.exp(-((Z+2.25)/.45)**2)),(.52+.24*np.exp(-((Z+2.25)/.45)**2))-r),np.minimum(np.minimum(-.05-Z+0*X,Z+2.9),Y+.02)),(x-.85,-.1,-2.95),(x+.85,.85,.1),.032,ba,2)
        with grupo(G,n):
            bola(.50,(x,.05,-2.32),bu,(1,.85,.95),.05,sub=5)
            for k in range(9): a=-2.6+k*.65; p=Vector((x+math.sin(a)*.36,-.30,-2.12+.10*math.cos(a*2))); o=bola(.085,p,mc,(1,.8,1),.15,sub=3,semente=k); tubo([p,p+Vector((.03,-.03,.16)),p+Vector((.06*math.sin(k),0,.28))],.022,mc,3,[1,.7,.3])
            # haste inteira em cima, aberta embaixo para mostrar os grãos de pigmento
            C=[(x,0,-1.98),(x,0,-1),(x,0,0),(x+.03,0,1),(x+.14,0,2),(x+.40,-.05,2.9)]; implicito(lambda X,Y,Z:np.minimum(np.minimum((r:=.27-np.hypot(X-x,Y)),np.maximum(.06-r,9*(Y-.12)*0-1)),np.minimum(np.minimum(.15-Z,Z+2.05),Y-.03)),(x-.3,0,-2.1),(x+.3,.3,.2),.02,fio,2)
            o=bola(1,(x,.16,-.95),co,(.22,.10,1.08),.02,sub=5); tubo([(x,0,.05),(x+.01,0,.7),(x+.05,0,1.4),(x+.18,-.03,2.2),(x+.46,-.08,2.95)],.27,fio,8,[1,1,.92,.66,.10])
            for k in range(int(230*dens)): z=R.uniform(-1.95,.02); xx=R.uniform(-.20,.20); bola(R.uniform(.022,.040),(x+xx,.05-.02*R.random(),z),gr,(1,.8,1.5),.1,sub=2)
        bola(.34,(x+.86,.10,-1.02),gd,(.8,.6,1.15),.22,2.4,sub=5,semente=int(x*3)+9); tubo([(x+.75,.1,-.85),(x+.58,.05,-.62),(x+.42,0,-.45)],.07,gd,4); tubo([(x-1.05,.05,-2.9),(x-.70,-.02,-2.55),(x-.35,-.05,-2.75),(x,.0,-2.62)],.05,va,4)
    estudio((1.4,-13,2.4),(0,0,0),60); luz((0,-6,3),(0,0,0),190,(1,.95,.88),3); rende('pelo-pigmento',1240,1040,pecas=G)
elif q=='pele':
    de=tecido('de','#d58f84','#fbd0c4',2.4,.45,.55,fino=20,verniz=.35); mc=tecido('mc','#6a4a8a','#c8a8e4',5,.35,.45,verniz=.5); gr=tecido('gr','#2f1a10','#6a4028',5,.2,.15,verniz=.6); va=tecido('va','#a02a28','#e87a68',5,.4,.4)
    TOM=(('#e8b89a','#fdeadb'),('#cf9468','#f4cfa6'),('#a8693f','#dba676'),('#7a4426','#b57a50'),('#4a2817','#80503a'))
    for i,(a,b) in enumerate(TOM):
        x0=(i-2)*1.72; ce=[tecido(f'c{i}{k}',a,b,3+k,.35,.45,fino=26,verniz=.4) for k in range(2)]; nu=tecido(f'n{i}','#7a4a5a','#c890a0',4,.2,.4); on=lambda x:.13*np.sin(x*7.3)
        with grupo(G,'p%d'%i):
            implicito(lambda X,Y,Z:np.minimum(np.minimum(.74-np.abs(X),.72-np.abs(Y-.7)),np.minimum(on(X)-.28-Z,Z+2.0)),(-.76,-.05,-2.05),(.76,1.45,0),.04,de,2).location=(x0,0,0)
            cor_=tecido(f's{i}',a,b,2,.5,.45,fino=20,veio=(a,9,.05),verniz=.3); implicito(lambda X,Y,Z:np.minimum(np.minimum(.75-np.abs(X),.70-np.abs(Y-.74)),np.minimum(1.12+.02*np.sin(X*11)-Z,Z-on(X)+.28)),(-.78,-.05,-.6),(.78,1.47,1.2),.034,cor_,2).location=(x0,0,0)
            for f in range(6):
                n=6; h=(.24,.24,.22,.18,.13,.09)[f]; z=-.16+sum((.24,.24,.22,.18,.13,.09)[:f])+0
                for k in range(n):
                    x=-.74+(k+.5+(.25 if f%2 else -.0))*1.48/n; 
                    if x>.68: continue
                    zz=z+.13*math.sin(x*7.3)*(1-f/6)+.02; o=caixa(1.48/n*.98,.24,h*.98,(x0+x,.0,zz+h/2),ce[(k+f)%2],.62,.08,k+f*7,3)
                    if f<4: bola(.045,(x0+x,-.12,zz+h/2),nu,(1,.5,.9),sub=2)
                    for g in range(int((0,3,6,11,17)[i]*(1,.9,.7,.5,.3,.2)[f])+(1 if i==0 and f==0 and k%3==0 else 0)): t=R.uniform(.2,2.9); bola(R.uniform(.014,.022),(x0+x+math.cos(t)*R.uniform(.03,.10),-.13,zz+h/2+math.sin(t)*h*.40),gr,sub=2)
            # o mesmo número de melanócitos em todas: muda o pigmento que eles entregam
            for x in(-.38,.36):
                z=-.20+.13*math.sin(x*7.3); p=Vector((x0+x,-.13,z)); bola(.105,p,mc,(1.1,.7,.9),.12,sub=4,semente=i)
                for d in((-.30,.30),(-.12,.48),(.12,.46),(.30,.28)): tubo([p,p+Vector((d[0]*.6,-.03,d[1]*.45)),p+Vector((d[0],-.01,d[1]))],.028,mc,3,[1.3,.8,.35])
                for g in range((1,3,6,9,13)[i]): bola(.018,p+Vector((R.uniform(-.08,.08),-.075,R.uniform(-.07,.07))),gr,sub=2)
            tubo([(x0-.72,.02,-1.45),(x0-.35,-.03,-1.15),(x0,-.03,-.95),(x0+.3,-.03,-1.2),(x0+.72,.02,-1.5)],.055,va,5)
    estudio((1.0,-14,3.4),(0,0,0),60); luz((0,-7,4),(0,0,0),200,(1,.95,.88),3.5); rende('pele-melanina',1400,640,pecas=G)
