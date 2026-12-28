from cenas import *; import sys
q=sys.argv[-1]; limpa(); G={}; S=solos(); F=verdes(); mt=T('mt','#5a3a22','#b48458',4,rel=.9,sss=.05,verniz=.1,fino=18); ri=T('ri','#9a7448','#ecd4a8',4); pr=T('pr','#08080c','#24242c',4,verniz=1); br=T('br','#d8d4cc','#ffffff',3,rel=.2); plano=lambda X,Y:0*X
def ondas(a,b=.0): return lambda X,Y:a*np.sin(X*1.1+b)+a*.5*np.cos(Y*1.7+X*.6)
def cap(h=.34): return [tufo([F[0],F[1]],12,h,.6),tufo([F[1],F[2]],10,h*.8,.8)]
def rm(): return [ramo(F[0]),ramo(F[1]),ramo(F[2])]
if q in('claro','escuro'):
    e=q=='escuro'; ca=T('ca',*(('#2a2420','#64584c') if e else ('#8a7e6c','#e0d8c4')),2.6,rel=.95,sss=.04,verniz=.08,fino=14,veio=(('#161210' if e else '#4a4034'),1.6,.07)); li=[T('l0','#a8b8a0','#f0f8e4',5,rel=.8),T('l1','#c8c898','#fffde0',5,rel=.8)]; ac=T('ac','#a89c84','#ece4cc',3,rel=.7,sss=.4); ae=T('ae','#1c1614','#544640',3,rel=.7,sss=.2); pt=T('pt','#3a3028','#7a6a58',5); p2=T('p2','#6a5a50','#a89488',5)
    f=lambda X,Y,Z:(1.95-np.hypot(X,(Y-1.95)))*1.0+.16*ruido3(X*1.0,Y,Z*.45,1.5,3)-.10*np.abs(np.sin(X*3.2+.6*np.sin(Z*1.1)+Z*.25))**6; o=implicito(lambda X,Y,Z:np.minimum(f(X,Y,Z),np.minimum(2.6-np.abs(Z)+.12*ruido3(X,Y,Z,1.5,5),1.6-Y)),(-2.3,-.4,-2.9),(2.3,1.7,2.9),.045,ca,1)
    sup=lambda x:1.95-math.sqrt(max(.01,1.95**2-x*x))
    if not e:
        for k in range(70):
            x=R.uniform(-1.7,1.7); z=R.uniform(-2.3,2.3); r=R.uniform(.10,.36); y=sup(x); n=V((x,-math.sqrt(max(.01,1.95**2-x*x)),0)); o=bola(r,(x,y-.02,z),li[k%2],(1,1,.12),.4,2.6,sub=4,semente=k); o.rotation_euler=n.to_track_quat('Z','Y').to_euler()
    def marip(x,z,s,m,m2,a):
        """Mariposa pousada: quatro asas abertas, corpo peludo e antenas."""
        C1=[(p.x,p.z) for p in curva([(.04,0,.16),(.42,0,.42),(.92,0,.50),(1.0,0,.32),(.80,0,.02),(.45,0,-.10),(.06,0,-.04),(.04,0,.16)],5)[:-1]]; C2=[(p.x,p.z) for p in curva([(.05,0,-.0),(.45,0,-.02),(.72,0,-.22),(.60,0,-.50),(.30,0,-.52),(.08,0,-.28),(.05,0,-.0)],5)[:-1]]; L=[]
        for lado in(1,-1):
            for C,y in((C1,-.03),(C2,.0)):
                g=contorno([(px*lado,pz) for px,pz in C]); L.append(implicito(lambda X,Y,Z:np.minimum(.018-np.abs(Y-y-.10*np.abs(X)**2),g(X[:,0,:],Z[:,0,:])[:,None,:].repeat(X.shape[1],1)*.6),(-1.1,-.12,-.6),(1.1,.2,.6),.0175,m,1))
            for t in(.30,.55,.80): L.append(tubo([(lado*(t*.95+.05*math.sin(w*9)),-.055+.09*t*t,.46-w*.52) for w in np.linspace(.03 if t>.4 else .15,.80-.25*t,9)],.016,m2,3))
            for px,pz in((.52,.24),(.70,.34),(.38,.10),(.42,-.28),(.55,-.18),(.86,.36),(.28,.22)): L.append(bola(.034,(lado*px,-.04+.10*px*px,pz),m2,(1.3,.4,1),.3,sub=2,semente=int(px*50)))
            L.append(tubo(curva([(lado*.04,-.05,.30),(lado*.14,-.08,.48),(lado*.30,-.05,.60)],4),.013,m2,3,[1.5-.1*i for i in range(9)]))
        L.append(bola(.10,(0,-.05,.13),m,(1,.9,1.5),.12,4,sub=4)); L.append(bola(.075,(0,-.05,-.15),m,(1,.9,2.6),.08,4,sub=4)); L.append(bola(.07,(0,-.05,.30),m,(1,.9,.9),.1,4,sub=3)); o=junta(L); y=sup(x); s*=.80; copia(o,(x,y-.10,z),(0,a,math.atan2(x,1.95)*1.0),s)
    A=[(-.85,1.55,1.0,.3),(.75,1.75,.95,-.4),(-.95,-.1,1.0,-.2),(.85,.35,1.0,.5),(-.35,-1.55,1.0,.1),(1.0,-1.25,.92,-.3)]
    esc_=(1,5) if not e else (0,)
    with grupo(G,'claras'): [marip(x,z,s,ac,p2,a) for i,(x,z,s,a) in enumerate(A) if (i in(0,1,2,3,5)) ^ e or (e and i==4)]
    with grupo(G,'escuras'): [marip(x,z,s,ae,pt,a) for i,(x,z,s,a) in enumerate(A) if not((i in(0,1,2,3,5)) ^ e or (e and i==4))]
    estudio((.3,-14,.8),(0,0,0),60); luz((-4,-7,3),(0,0,0),230,(1,.95,.88),3.5); rende('mariposas-escuro' if e else 'mariposas-claro',900,1180,pecas=G)
elif q=='gargalo':
    vi=T('vi','#8ab8c4','#e4f8fa',3,rel=.05,sss=.2,rug=.08,verniz=1); M=[T('m0','#b8241c','#ff7a5c',3,rel=.2,verniz=1,rug=.18),T('m1','#1c5a9a','#74b8f4',3,rel=.2,verniz=1,rug=.18),T('m2','#c8901c','#ffe070',3,rel=.2,verniz=1,rug=.18),T('m3','#3f8a3a','#a8e880',3,rel=.2,verniz=1,rug=.18)]; ro=T('ro_','#a07448','#e8c494',4,rel=.8)
    def bes(p,m,e,a):
        L=[bola(.17,(0,0,0),m,(1.05,.75,1.3),.01,sub=4),bola(.10,(0,-.02,.21),pr,(1.2,.8,.7),sub=3)]; L.append(tubo([(0,-.132,.20),(0,-.142,.0),(0,-.10,-.20)],.010,pr,2)); [L.append(bola(.030,(s*.075,-.115,z),pr,(1,.4,1),sub=2)) for s in(-1,1) for z in(.07,-.07)]; [L.append(tubo([(s*.12,0,z),(s*.24,-.02,z+.05),(s*.29,0,z-.06)],.014,pr,2)) for s in(-1,1) for z in(.12,0,-.12)]; o=junta(L); return o
    B=[bes((0,0,0),m,1,0) for m in M]; gar=lambda z:np.interp(z,[-3.0,-2.6,-1.6,-1.0,-.6,-.25,0,.25,.6,1.0,1.6,2.6,3.0],[1.36,1.46,1.5,1.36,.92,.48,.38,.48,.92,1.36,1.5,1.46,1.36])
    bz=PI if False else gar
    implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=gar(Z)-np.hypot(X,Y)),.075-k),np.minimum(Y+.0,2.95-np.abs(Z))),(-1.7,-.1,-3.1),(1.7,1.7,3.1),.036,vi,3); [tubo([(s*(gar(z)-.03),.0,z) for z in np.linspace(-2.85,2.85,60)],.045,vi,4) for s in(-1,1)]
    def enche(z0,z1,cores,n,sep=.40):
        us=[]
        for t in range(6000):
            z=R.uniform(z0,z1); r=float(gar(z))-.30
            if r<=0: continue
            x=R.uniform(-r,r)
            if all(math.hypot(x-a,z-b)>sep for a,b in us): us.append((x,z)); c=cores[len(us)%len(cores)]; copia(B[c],(x,.12+R.uniform(0,.15),z),(0,R.uniform(-.8,.8),0),1.08)
            if len(us)>=n: return
    with grupo(G,'antes'): enche(.85,2.65,[0,1,2,3,1,0,3,2],24)
    with grupo(G,'passam'): copia(B[1],(0,.0,.18),(0,.3,0),1.05); copia(B[2],(-.02,.0,-.32),(0,-.2,0),1.05)
    with grupo(G,'depois'): enche(-2.65,-.85,[1,1,1,2,1],24)
    estudio((.3,-14,.6),(0,0,0),60); luz((-3,-7,2),(0,0,0),220,(1,.96,.92),3.5); rende('gargalo-besouros',760,1240,pecas=G)
elif q=='especie':
    ag=T('ag','#1c6a90','#8ad8e8',1.6,rel=.2,sss=.3,verniz=.9,rug=.15); pa=[T('pa','#c8481c','#ffb060',4),T('pb','#a83a1c','#f89058',4)]; pb=[T('pc','#c89a1c','#fff08c',4),T('pd','#a8741c','#f0c858',4)]; pv=[T('p0','#2f7a3a','#94e088',4,verniz=.8),T('p1','#6a7a24','#d4e070',4,verniz=.8)]
    g=lambda X:-1.75+2.75*np.exp(-(X/.62)**2)+2.0*(np.abs(X)/3.75)**8; h=lambda X,Y:np.minimum(g(X)+.05*np.sin(X*3+Y*2),1.05)
    for i,(d0,d1,m) in enumerate(((0,.22,S['hu']),(.22,1.0,S['te']),(1.0,5,S['ro']))): implicito(lambda X,Y,Z:np.minimum(np.minimum(3.8-np.abs(X)+.05*ruido3(X,Y,Z,1.2,1),1.1-np.abs(Y)+.03*ruido3(X,Y,Z,1.5,2)),np.minimum(h(X,Y)-d0-Z+(.05*ruido3(X,Y,0*Z,1.4,i) if i else 0),np.minimum(Z-h(X,Y)+d1,Z+2.7+.05*ruido3(X,Y,Z,1.4,9)))),(-4,-1.3,-2.9),(4,1.3,1.3),.055,m,1)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(3.7-np.abs(X),1.0-np.abs(Y)),np.minimum(-.02+.03*np.sin(X*5+Y*3)+.025*np.sin(X*2.2-Y*4)-Z,Z-h(X,Y))),(-4,-1.2,-2),(4,1.2,.1),.05,ag,1)
    C=cap(.3); gramado(C,h,.55,1.0,60,0,(.8,1.2)); [gramado(C,h,.15,1.0,14,s*3.62,(.8,1.2)) for s in(-1,1)]; B=rm(); arvore((0,.35,.98),.75,mt,F,B,.55,3,100,4,.06,.8); raizes(0,-1.12,.85,6,1.5,ri,.035,.35)
    def planta(x,h_,m):
        P=curva([(x,-1.05,float(h(np.array(x),np.array(-1.)))),(x+.10,-1.08,-1.7+h_*.4),(x-.08,-1.08,-1.7+h_*.75),(x+.06,-1.06,-1.7+h_)],7); tubo(P,.024,m,4); [lamina(([P[i],P[i]+V((s*.1,-.05,.12)),P[i]+V((s*.26,-.05,.16)),P[i]+V((s*.11,.0,.0))],[(0,1,2,3)]),m,esp=.014) for i in range(2,len(P)) for s in(-1,1)]
    [planta(x,z,pv[0]) for x,z in((-3.1,.9),(-2.75,1.2),(-1.25,.7))]; [bola(r,(x,-1.05,-1.62),S['ro'],(1.1,.8,.8),.2,sub=4,semente=k) for k,(x,r) in enumerate(((1.4,.2),(1.85,.26),(2.9,.24),(3.2,.17)))]
    with grupo(G,'esquerda'): [peixe((x,-1.13,z),e,*pa,pr,s,.85) for x,z,e,s in((-2.35,-.62,.50,1),(-1.55,-1.05,.42,-1),(-2.9,-1.2,.36,1),(-1.35,-.38,.32,1))]
    with grupo(G,'direita'): [peixe((x,-1.13,z),e,*pb,pr,s,1.55) for x,z,e,s in((2.2,-.68,.50,-1),(1.5,-1.12,.40,1),(3.0,-1.12,.36,-1),(1.35,-.40,.30,-1))]
    estudio((.8,-16,2.8),(0,0,-.3),60); luz((0,-8,1),(0,0,-.5),280,(1,.97,.92),5); rende('lagos-separados',1300,860,pecas=G)
elif q.startswith('bio'):
    B=rm(); esc=T('esc','#1c3a18','#3f7a2c',4,rel=.4); ag=T('ag','#1c5a70','#6cb8c4',2,rel=.2,verniz=1,rug=.12); es=T('es','#c8b890','#fffbe8',4); ct=T('ct','#3f7a4a','#a8dc98',4,verniz=.5); C=cap(.28); LX=2.0
    def frond(m,n=13,L=.75):
        P=[V((L*u,0,.28*math.sin(u*2.6)-.30*u*u)) for u in np.linspace(0,1,n)]; Q=[tubo(P,.012,m,2)]
        for i,p in enumerate(P[1:],1):
            for s in(-1,1): l=.24*math.sin(math.pi*min(1,.15+i/n*.95)); Q.append(lamina(([p,p+V((.06,s*l*.5,-.02)),p+V((.13,s*l,-.10)),p+V((.03,s*l*.55,-.04))],[(0,1,2,3)]),m,esp=.008))
        return junta(Q)
    def palm(p,h,fr,r=.05,n=11): p=V(p); tronco([p,p+V((.05,0,h*.5)),p+V((.0,0,h))],r,mt,6,.8); [copia(fr[k%len(fr)],p+V((0,0,h)),(0,R.uniform(-.35,.25),k*6.283/n+R.uniform(-.1,.1)),1) for k in range(n)]
    def base(cx,cam,t,nome):
        terreno(LX-.12,1.15,cam,t,cx,.05,3)
    H=lambda t,x,y:float(t(np.array(x),np.array(y)))
    if q=='bioumido':
        with grupo(G,'amazonia'):
            t=lambda X,Y:.06*np.sin(X*3)-.38*np.exp(-((X+3.25)/.42)**4); base(-2.1,[(.18,S['hu']),(.95,S['te']),(1.3,S['ar'])],t,'a'); implicito(lambda X,Y,Z:np.minimum(np.minimum(np.minimum(X+3.96,-2.6-X),1.12-np.abs(Y)),np.minimum(-.10+.02*np.sin(Y*7+X*4)-Z,Z-t(X,Y))),(-4.1,-1.2,-.6),(-2.5,1.2,.1),.04,ag,1)
            for i,(x,y,h,w) in enumerate(((-2.35,.6,2.5,.75),(-1.35,.6,2.9,.85),(-.6,.5,2.2,.62),(-3.6,.75,2.2,.6),(-1.85,-.1,1.4,.48),(-.9,-.2,1.2,.45))): arvore((x,y,H(t,x,y)),h,mt,F,B,w,i,120,4,.09,.95,miolo=esc)
            fr=[frond(F[1]),frond(F[0])]; palm((-2.35,-.55,0),1.0,fr,.045); palm((-.45,-.6,0),.7,fr,.04); [bola(.20,(x,y,-.08),F[1],(1,1,.10),.04,sub=3) for x,y in((-3.5,-.7),(-3.2,-.2),(-3.05,-.85))]; gramado(C,t,1.2,1.0,60,-1.4); raizes(-1.4,-1.17,-.05,8,.35,ri,.035,1.0)
        with grupo(G,'atlantica'):
            t=lambda X,Y:1.5/(1+np.exp(-(X-2.2)*2.0))+.05*np.sin(X*4+Y*2); base(2.1,[(.18,S['hu']),(1.0,S['te']),(1.3,S['ro'])],t,'b')
            for i,(x,y,h,w) in enumerate(((.6,.6,1.6,.60),(1.35,.65,1.7,.62),(2.2,.6,1.5,.58),(3.0,.6,1.45,.58),(3.65,.5,1.2,.45),(.55,-.35,1.0,.42),(1.9,-.35,.95,.42),(3.35,-.3,.85,.42))): arvore((x,y,H(t,x,y)),h,mt,F,B,w,i+20,110,4,.07,.95,miolo=esc)
            fr=[frond(F[1]),frond(F[2])]; palm((1.25,-.6,H(t,1.25,-.6)),.95,fr,.035); palm((2.75,-.65,H(t,2.75,-.65)),.85,fr,.035); bro=ramo(T('bro','#a83a4a','#ff9a8c',4),11,.24,.035,.05); [copia(bro,(x,y,H(t,x,y)+z),(-.5,0,k),1.0) for k,(x,y,z) in enumerate(((.55,-.45,.62),(1.9,-.45,.60),(3.35,-.40,.55),(1.6,-.8,.05),(2.4,-.9,.05),(3.1,-.9,.05)))]; gramado(C,t,1.7,1.0,90,2.1); raizes(2.1,-1.17,.75,9,.6,ri,.035,1.3)
        estudio((.6,-18,4.2),(0,0,.9),60); luz((0,-8,3),(0,0,1),300,(1,.97,.88),6); rende('biomas-umidos',1480,900,pecas=G)
    elif q=='bioseco':
        sec=T('sec','#c86a34','#f4b480',4,rel=.95,sss=.05,verniz=.05,fino=20,veio=('#7a3418',3.2,.06)); lat=T('lat','#a83a1c','#e88450',4,rel=.95,sss=.05,verniz=.05,fino=20); pal=[tufo([T('pa','#a88430','#f0d888',4),T('pb','#c89c40','#fff0ac',4)],12,.36,.6)]; gal=T('gal','#8a7e74','#dcd4c8',4,rel=.8); cas=T('cas','#4a3424','#a08468',3,rel=.95,sss=.03,verniz=.05,fino=12,veio=('#24180f',4,.10))
        with grupo(G,'caatinga'):
            t=lambda X,Y:.05*np.sin(X*2.5+Y); base(-2.1,[(.55,sec),(1.3,S['ro'])],t,'a')
            def mand(p,h,e=1):
                p=V(p); 
                def col(P,r):
                    P=curva(P,7); tubo(P,r,ct,6,[1]*(len(P)-1)+[.5]); bola(r,P[-1],ct,(1,1,1.1),sub=3)
                    for k in range(8): a=k*.785; d=V((math.cos(a),math.sin(a),0))*r*.92; tubo([q_+d for q_ in P],r*.26,ct,3); [tubo([q_+d*1.15,q_+d*2.2+V((0,0,R.uniform(-.03,.05)))],.006,es,1) for q_ in P[::2] if d.y<.1]
                col([p,p+V((0,0,h*.5)),p+V((0,0,h))],.10*e); [col([p+V((0,0,h*b)),p+V((s*.30*e,-.02,h*b+.04)),p+V((s*.38*e,-.03,h*b+.35)),p+V((s*.38*e,-.03,h*b+hh))],.075*e) for s,b,hh in((-1,.32,.85*e),(1,.45,.75*e))]
            mand((-3.15,.25,0),1.95); mand((-1.15,.45,0),1.6,.9)
            def seca(p,h,sem):
                Q=random.Random(sem); p=V(p)
                def g(a,ang,l,r,n):
                    b=a+V((math.sin(ang)*l,Q.uniform(-.12,.12)*l,math.cos(ang)*l)); tubo([a,a.lerp(b,.5)+V((Q.uniform(-.05,.05),0,0)),b],r,gal,4,[1.1,.9,.65]); (([g(b,ang+s*Q.uniform(.3,.75),l*.74,r*.62,n-1) for s in(-1,1)]) if n else None)
                g(p,Q.uniform(-.1,.1),h*.36,.055,5)
            seca((-2.15,.35,0),1.9,3); seca((-.5,.1,0),1.4,8); mac=T('mac','#c8b8a0','#fff6e4',4); [ (bola(.13,(x,y,.09),ct,(1.1,1.1,.9),.06,sub=4),bola(.07,(x,y,.21),T('v%d'%k,'#a81c3a','#ff7a7a',4),sub=3)) for k,(x,y) in enumerate(((-2.55,-.75),(-1.75,-.8),(-.75,-.75)))]; [bola(R.uniform(.07,.16),(R.uniform(-3.8,-.4),R.uniform(-1,.9),.04),S['ro'],(1.2,1,.7),.25,sub=3,semente=k) for k in range(12)]; [copia(pal[0],(R.uniform(-3.8,-.4),R.uniform(-1,.9),0),(0,0,k),.7) for k in range(16)]; raizes(-2.1,-1.17,-.05,9,.38,ri,.03,1.5)
        with grupo(G,'cerrado'):
            t=lambda X,Y:.05*np.sin(X*2+Y); base(2.1,[(1.9,lat),(2.5,S['ro'])],t,'b')
            def torta(p,h,sem):
                Q=random.Random(sem); p=V(p); a=Q.choice((-1,1)); P=[p,p+V((a*.22,0,h*.3)),p+V((-a*.12,0,h*.58)),p+V((a*.18,0,h*.85))]; tronco(P,.13,cas,7,.6)
                for k in range(4): b=P[2 if k%2 else 3]; s=(-1)**k; f=b+V((s*(.40+.08*k),Q.uniform(-.2,.2),.28+.10*k)); tronco([b,b.lerp(f,.5)+V((0,0,-.10)),f],.065,cas,5,.5); copa(f,.24,(1.3,1,.6),esc,B,46,k+sem,1.1)
            torta((1.2,.3,0),1.6,2); torta((2.35,.45,0),1.85,5); torta((3.45,.25,0),1.45,7); [copia(pal[0],(R.uniform(.35,3.85),R.uniform(-1.05,1.0),0),(0,0,k),R.uniform(1.0,1.6)) for k in range(150)]
            [tubo(curva([(x,-1.17,-.02),(x+.10,-1.19,-.7),(x-.07,-1.19,-1.4),(x+.04,-1.18,-2.05)],6),.075,ri,5,[1.3-1.0*i/18 for i in range(19)]) or raizes(x,-1.18,-.25,5,.7,ri,.028,.45) for x in(1.2,2.35,3.45)]; cu=T('cu','#a8481c','#e89c60',4,rel=.9); implicito(lambda X,Y,Z:cone(X,Y,Z,(1.68,-.55,-.1),(1.72,-.55,.62),.24,.07)+.08*ruido3(X,Y,Z,3,4),(1.3,-.95,-.2),(2.1,-.15,.85),.03,cu,1)
        estudio((.6,-18,3.6),(0,0,0),60); luz((0,-8,2),(0,0,0),300,(1,.95,.84),6); rende('biomas-secos',1480,940,pecas=G)
    else:
        pal=[tufo([T('pa','#8a9430','#e4e88c',4),F[1]],13,.40,.55)]
        with grupo(G,'pantanal'):
            t=lambda X,Y:-.30+.42*np.exp(-((X+.95)/.60)**4)+.36*np.exp(-((X+3.7)/.40)**4)+.02*np.sin(X*5+Y*3); base(-2.1,[(.25,S['hu']),(1.0,S['te']),(1.35,S['ar'])],t,'a'); implicito(lambda X,Y,Z:np.minimum(np.minimum(np.minimum(X+3.95,-.25-X),1.1-np.abs(Y)),np.minimum(.0+.02*np.sin(X*6+Y*4)-Z,Z-t(X,Y))),(-4.1,-1.2,-.5),(-.1,1.2,.15),.04,ag,1)
            fr=[frond(F[1]),frond(F[0])]; palm((-1.25,.4,.1),1.55,fr,.05); palm((-.65,.5,.1),1.25,fr,.045); arvore((-3.65,.45,.05),1.1,mt,F,B,.45,4,90,4,.055,.9,miolo=esc); vr=T('vr','#4a8a2c','#c0ec80',4,verniz=.7); 
            for x,y,r in((-2.95,-.65,.27),(-2.4,-.25,.24),(-2.05,-.8,.25),(-2.75,.35,.22),(-1.85,.3,.20)): o=bola(r,(x,y,.03),vr,(1,1,.07),.02,sub=4); tubo([(x+math.cos(a)*r,y+math.sin(a)*r,.06) for a in np.linspace(0,6.2,24)],.022,vr,3); 
            fl=T('fl','#d86a9a','#ffdcec',4,sss=.5); H_=ramo(fl,10,.13,.04,.02); copia(H_,(-2.4,-.25,.07),(0,0,0),1.1); gramado([pal[0]],t,.62,1.0,46,-.95); gramado([pal[0]],t,.22,1.0,14,-3.72)
            av=T('av','#c8ccd4','#ffffff',4,rel=.5); pt=T('pt','#141418','#3c3c44',4); vm=T('vm','#a81c1c','#ff6a50',4); p=V((-1.75,-.95,.0)); bicho([('e',(0,0,.62),(.26,.13,.15)),('c',(-.14,0,.68),(-.24,0,.98),.07,.04),('c',(.18,0,.60),(.42,0,.50),.08,.03)],p,1,av,.05,.02); bicho([('c',(-.24,0,.98),(-.27,0,1.12),.045,.055),('c',(-.30,0,1.12),(-.58,0,1.02),.045,.012)],p,1,pt,.02,.018); bola(.055,p+V((-.23,0,.93)),vm,(1,1,.8),sub=3); [tubo([p+V((x,y,.5)),p+V((x+.02,y,.25)),p+V((x,y,-.02))],.014,pt,3) for x,y in((.0,-.05),(.07,.05))]
        with grupo(G,'pampa'):
            t=lambda X,Y:.16+.17*np.sin(X*1.7+.4)+.08*np.cos(Y*2+X); base(2.1,[(.42,S['hu']),(1.0,S['te']),(1.45,S['ar'])],t,'b'); gramado([pal[0],C[0]],t,1.8,1.08,330,2.1,(.7,1.25)); arvore((3.35,.55,H(t,3.35,.55)),.75,mt,F,B,.42,8,90,4,.05,.8,miolo=esc)
            vb=T('vb','#8a3c1c','#e09058',4,rel=.6); 
            def boi(x,y,e,v): p=V((x,y,H(t,x,y))); bicho([('e',(0,0,.62),(.50,.22,.26)),('c',(-.40,0,.72),(-.62,0,.62),.17,.12),('e',(-.74,0,.55),(.16,.10,.12)),('c',(-.80,0,.50),(-.92,0,.42),.08,.06),('c',(-.34,-.12,.5),(-.35,-.12,.02),.08,.05),('c',(-.28,.12,.5),(-.26,.12,.02),.08,.05),('c',(.36,-.12,.5),(.38,-.12,.02),.10,.05),('c',(.40,.12,.5),(.44,.12,.02),.10,.05),('c',(.48,0,.72),(.54,0,.30),.03,.03)],p,e,vb,.06,.024,v); [tubo([p+V((-.68*v,s*.07,.64))*e,p+V((-.70*v,s*.19,.70))*e,p+V((-.76*v,s*.20,.80))*e],.024*e,br,3,[1.3,1,.3]) for s in(-1,1)]; bola(.02,p+V((-.80*v,-.10,.58))*e,pr,sub=2)
            boi(1.35,-.35,.85,1); boi(2.45,-.1,.75,-1); fl=T('fl2','#c86ab0','#ffd8f4',4); [bola(.045,(x:=R.uniform(.4,3.8),y:=R.uniform(-1,.8),H(t,x,y)+.38),fl,(1,1,.7),.2,sub=2) for _ in range(20)]; raizes(1.4,-1.17,.05,12,.42,ri,.016,1.0); raizes(2.9,-1.17,.05,12,.42,ri,.016,.9)
        estudio((.6,-18,4.2),(0,0,.1),60); luz((0,-8,2),(0,0,0),300,(1,.97,.88),6); rende('biomas-abertos',1480,760,pecas=G)
elif q=='clado':
    ma=T('ma','#6a4a2c','#c89c68',4,rel=.8,sss=.08,fino=18,veio=('#3a2614',3,.06)); an=T('an','#c8901c','#ffe08c',3,rel=.2,verniz=1); pa=T('pa','#3f7a24','#a8dc58',3,verniz=1,rug=.25); la=T('la','#4a7a4a','#c8dc8c',4,rel=.8,fino=60,veio=('#24482a',9,.06)); ga=T('ga','#c8601c','#ffc070',4,rel=.6); gb=T('gb','#8a2c14','#e87a4c',4,rel=.6); bi=T('bi','#c8901c','#ffe080',4,verniz=.8); ro=T('rt','#8a6a50','#d8b89c',5,rel=.8); rb=T('rb','#d89a94','#ffd8d0',4,sss=.5)
    X=[-3.3,-1.1,1.1,3.3]; T_=1.0; r_=.115
    # anfíbio | (mamífero | (lagarto | ave))
    N1=V((-.3,0,-2.35)); N2=V((.85,0,-1.35)); N3=V((2.2,0,-.35))
    with grupo(G,'raiz'): tubo(curva([(-.9,.05,-3.3),(-.65,0,-2.9),N1],6),r_*1.35,ma,7); tubo(curva([N1,(-1.5,0,-1.7),(-2.7,0,-.6),(-3.3,0,.55)],8),r_,ma,7,[1.2-.35*i/24 for i in range(25)])
    with grupo(G,'amniota'): tubo(curva([N1,N1.lerp(N2,.5),N2],6),r_*1.15,ma,7); tubo(curva([N2,(.1,0,-.8),(-.7,0,-.1),(-1.1,0,.55)],8),r_*.95,ma,7,[1.2-.35*i/24 for i in range(25)]); tubo(curva([N2,N2.lerp(N3,.5),N3],6),r_,ma,7); tubo(curva([N3,(1.7,0,-.05),(1.25,0,.25),(1.1,0,.55)],8),r_*.9,ma,7); tubo(curva([N3,(2.75,0,-.05),(3.15,0,.25),(3.3,0,.55)],8),r_*.9,ma,7)
    with grupo(G,'nos'): [bola(.21,n+V((0,-.06,0)),an,sub=5) for n in(N1,N2,N3)]
    [bola(.62,(x,.10,.55),ma,(1,.7,.16),.04,sub=4) for x in X]
    with grupo(G,'ra'):
        p=V((X[0]+.05,-.1,.62)); e=1.05; bicho([('e',(.12,0,.32),(.50,.34,.27)),('c',(-.10,0,.38),(-.42,0,.50),.27,.19),('e',(-.48,0,.47),(.24,.27,.15)),('e',(-.42,-.17,.64),(.10,.09,.10)),('e',(-.42,.17,.64),(.10,.09,.10)),('c',(-.22,-.27,.26),(-.30,-.38,.02),.08,.05),('c',(-.22,.27,.26),(-.30,.38,.02),.08,.05),('c',(.45,-.28,.26),(.02,-.44,.20),.15,.10),('c',(.02,-.44,.20),(.42,-.46,.04),.09,.05),('c',(.42,-.46,.04),(.08,-.55,.02),.05,.05),('c',(.45,.28,.26),(.10,.44,.2),.15,.10)],p,e,pa,.07); [olho(p+V((-.44,s*.225,.65))*e,.065,pr,br) for s in(-1,1)]; tubo(curva([p+V((-.78,-.05,.46)),p+V((-.61,-.27,.47)),p+V((-.38,-.31,.50))],5),.013,pr,2)
    with grupo(G,'rato'):
        p=V((X[1]+.02,-.1,.62)); bicho([('e',(.12,0,.36),(.46,.28,.32)),('c',(-.12,0,.36),(-.42,0,.40),.24,.15),('c',(-.42,0,.40),(-.72,0,.30),.14,.045),('e',(-.32,-.15,.60),(.06,.11,.13)),('e',(-.32,.15,.60),(.06,.11,.13)),('c',(-.25,-.14,.20),(-.34,-.16,.03),.07,.045),('c',(-.2,.14,.2),(-.28,.16,.03),.07,.045),('e',(.28,-.16,.20),(.22,.12,.18)),('c',(.24,-.22,.05),(.02,-.22,.04),.05,.04)],p,1.1,ro,.07); olho(p+V((-.50,-.125,.44))*1.1,.036,pr,br); bola(.045,p+V((-.80,0,.33)),rb,sub=3); tubo(curva([p+V((.58,0,.28)),p+V((.85,-.15,.10)),p+V((.95,-.25,.45)),p+V((.72,-.3,.62))],7),.045,rb,4,[1.3-1.0*i/21 for i in range(22)]); [tubo([p+V((-.72,-.04*s-.03,.31)),p+V((-.82,-.22*s-.08,.31+.05*k))],.006,br,1) for s in(1,) for k in(-1,0,1,2)]; bicho([('e',(-.375,-.17,.605),(.03,.07,.09))],p,1.1,rb,.02)
    with grupo(G,'lagarto'):
        p=V((X[2]+.0,-.1,.62)); bicho([('c',(-.22,0,.26),(.35,0,.24),.19,.16),('c',(-.22,0,.28),(-.50,0,.42),.15,.11),('e',(-.62,0,.45),(.18,.12,.10)),('c',(-.68,0,.43),(-.82,0,.40),.075,.05),('c',(-.22,-.14,.24),(-.32,-.33,.20),.075,.05),('c',(-.32,-.33,.20),(-.40,-.34,.02),.05,.04),('c',(-.2,.14,.24),(-.15,.33,.2),.075,.05),('c',(.32,-.12,.22),(.40,-.34,.22),.09,.06),('c',(.40,-.34,.22),(.28,-.40,.02),.055,.04),('c',(.32,.12,.22),(.45,.3,.1),.08,.05)],p,1.12,la,.06); tubo(curva([p+V((.35,0,.27)),p+V((.72,-.05,.18)),p+V((.92,-.18,.10)),p+V((.72,-.42,.10)),p+V((.42,-.55,.08))],7),.165,la,6,[1-.93*i/28 for i in range(29)]); olho(p+V((-.66,-.105,.49))*1.12,.032,pr,br); [bola(.035,p+V((-.45+k*.10,0,.52-.03*k if k<3 else .47-.008*k)),gb,(1,.5,1.7),sub=2) for k in range(9)]
    with grupo(G,'ave'):
        p=V((X[3]+.02,-.1,.62)); bicho([('e',(.05,0,.52),(.34,.24,.27)),('c',(-.10,0,.60),(-.26,0,.86),.20,.15),('e',(-.30,0,.92),(.17,.15,.155)),('c',(.28,0,.50),(.78,0,.30),.13,.05)],p,1.1,ga,.08); bicho([('e',(.14,-.21,.54),(.32,.07,.17)),('c',(.30,-.19,.48),(.68,-.10,.30),.08,.02)],p,1.1,gb,.05); tubo([p+V((-.46,0,1.02)),p+V((-.60,0,1.0)),p+V((-.70,0,.95))],.055,bi,5,[1.2,.8,.15]); olho(p+V((-.38,-.13,.97))*1.1,.034,pr,br); [ (tubo([p+V((x,y,.36)),p+V((x+.02,y,.02))],.022,bi,3),[tubo([p+V((x+.02,y,.03)),p+V((x+.02+dx,y+dy,.02))],.018,bi,2) for dx,dy in((-.15,-.05),(-.15,.06),(.10,0))]) for x,y in((.02,-.09),(.10,.09))]
    estudio((.4,-16,1.4),(0,0,-.6),60); luz((0,-8,1),(0,0,-.4),260,(1,.96,.9),5); rende('cladograma-tetrapodes',1300,900,pecas=G)
elif q=='cloro':
    ex=T('ex','#3f8a34','#a8e070',3,sss=.5,verniz=.6); it=T('it','#5aa040','#c8f090',3,sss=.5); es=T('es','#a8c874','#ecfcc8',3,sss=.5,rel=.25); ti=[T('t0','#1f6a2a','#6cc45c',4,verniz=.8),T('t1','#2a7a34','#80d468',4,verniz=.8)]; am=T('am','#d8ccb4','#fffdf4',4,sss=.6); go=T('go','#c8901c','#ffe48c',4,verniz=1); dn=T('dn','#8a4ab0','#dcaaf4',4); rb=T('rb','#c86a4a','#ffc8a4',5)
    B=((-3.5,-.1,-2.0),(3.5,1.9,2.0)); d=lambda X,Y,Z:(1-np.sqrt((X/3.3)**2+(Y/1.65)**2+((Z-.10*np.sin(X*.9))/1.75)**2))*1.7+.02*ruido3(X,Y,Z,2,3)
    for a,b,m in((0,.10,ex),(.17,.25,it)): implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=d(X,Y,Z))-a,b-k),Y),*B,.036,m,2)
    implicito(lambda X,Y,Z:np.minimum(d(X,Y,Z)-.26,Y-.45),*B,.045,es,2)
    with grupo(G,'grana'):
        D=[]
        for m in ti: o=bolsa(.40,.40,.055,m,onda=.01,borda=.5,sub=5); o.location=(0,0,-50); D.append(o)
        ps=[(-2.25,.1,-.25,5),(-1.35,.05,.45,8),(-1.25,.15,-.75,6),(-.30,.05,-.10,9),(.65,.1,.62,7),(.75,.05,-.62,8),(1.6,.1,.12,8),(2.35,.15,-.25,5)]
        for x,y,z,n in ps: [copia(D[k%2],(x,y,z+(k-n/2)*.118),(R.uniform(-.03,.03),R.uniform(-.03,.03),k),1) for k in range(n)]
        for (a,b,dz) in((0,1,.1),(0,2,-.1),(1,3,-.1),(2,3,-.25),(3,4,.25),(3,5,-.3),(4,6,.1),(5,6,-.05),(6,7,-.1),(1,4,.25),(2,5,-.2)): p=V(ps[a][:3]); q_=V(ps[b][:3]); m=p.lerp(q_,.5); o=bolsa((q_-p).length*.5,.22,.035,ti[0],onda=.03,borda=.4,sub=4); o.location=m+V((0,.12,dz)); o.rotation_euler=(0,-math.atan2(q_.z-p.z,q_.x-p.x),0)
    with grupo(G,'estroma'):
        [bola(r,(x,.10,z),am,(1.5,.8,.8),.06,sub=4) for x,z,r in((-.45,1.02,.19),(1.75,-.85,.17))]; [bola(.085,(x,.02,z),go,sub=4) for x,z in((-2.55,.55),(-.75,-1.28),(1.55,.98),(2.72,.28),(.15,-1.22),(-1.95,.95))]; tubo([(-1.95+.22*math.cos(a)*(1+.25*math.sin(3*a)),.05,-.98+.14*math.sin(a)*(1+.3*math.cos(4*a))) for a in np.linspace(0,6.28,40)],.022,dn,3)
        for k in range(70): x=R.uniform(-2.7,2.7); z=R.uniform(-1.3,1.3); (bola(.034,(x,.16,z),rb,sub=2) if float(d(np.array(x),np.array(.2),np.array(z)))>.34 and all(abs(x-a[0])>.44 or abs(z-a[2])>.12*a[3]/2+.1 for a in ps) else None)
    estudio((.4,-14,2.6),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.97,.88),4); rende('cloroplasto-corte',1280,820,pecas=G)
elif q=='tila':
    AT=atomos(); li=[T('l0','#5aa03a','#c8f08c',4,verniz=.7),T('l1','#6ab044','#d8f8a0',4,verniz=.7)]; ca=T('ca','#d8c078','#fff6cc',4); f2=T('f2','#1f7a34','#74d46c',3,rel=.6,verniz=.8); f1=T('f1','#1c6a6a','#6cd0c4',3,rel=.6,verniz=.8); cy=T('cy','#c86a24','#ffc47c',3,rel=.6,verniz=.8); sy=T('sy','#8a4ab0','#dcb0f8',3,rel=.5,verniz=.8); s2=T('s2','#6a5ac0','#b8b0f8',3,rel=.5,verniz=.8); el=T('el','#d8b01c','#fff890',3,verniz=1); hp=T('hp','#c82c4a','#ff94a0',3,verniz=1); pq=T('pq','#4a5ab0','#a8b8f8',4)
    b=bola(.115,(0,0,-50),li[0],sub=3); b2=bola(.115,(0,0,-50),li[1],sub=3); K=[(-2.75,.72),(-1.0,.62),(.75,.72),(2.65,.52)]
    c=tubo([(0,0,0),(.02,0,-.14),(-.01,0,-.27)],.030,ca,2); c=malha(c); c.location=(0,0,-50)
    for s in(1,-1):
        for i in range(-19,20):
            for j in range(0,6):
                x=i*.205+(j%2)*.1; y=j*.20-.1
                if any(math.hypot(x-a,(y-.25)*.9)<r*.92 for a,r in K): continue
                z=.36*s+.03*math.sin(x*1.7+y); copia(b if (i+j)%3 else b2,(x,y,z)); 
                if j<2: [copia(c,(x+dx,y,z-(.09 if s>0 else -.09)),(0 if s>0 else math.pi,0,0)) for dx in(-.045,.045)]
    with grupo(G,'foto'):
        for x,m,r in((K[0][0],f2,.70),(K[2][0],f1,.68)): bola(r,(x-.18,.22,0),m,(.82,.75,.98),.16,1.6,sub=5,semente=1); bola(r*.86,(x+.36,.26,.02),m,(.8,.72,1.06),.16,1.6,sub=5,semente=5); [bola(.075,(x+dx,-.40,z),el if k%3==0 else li[0],sub=3) for k,(dx,z) in enumerate(((-.28,.32),(-.05,.12),(.24,.34),(-.32,-.15),(.12,-.22),(.36,.02),(-.1,-.42)))]
        bola(.56,(K[1][0]-.08,.25,-.02),cy,(.72,.7,1.05),.14,1.6,sub=5,semente=3); bola(.34,(K[1][0]+.22,.2,-.42),cy,(.9,.8,.9),.14,1.6,sub=4,semente=6)
    with grupo(G,'sintase'):
        x=K[3][0]; [bola(.155,(x+math.cos(a)*.27,.28+math.sin(a)*.27,0),s2,(1,1,2.5),.04,sub=4) for a in np.linspace(0,5.5,8)]; tubo([(x,.25,.3),(x+.03,.22,.75),(x,.25,1.05)],.10,s2,6); [bola(.29,(x+math.cos(a+.3)*.33,.28+math.sin(a+.3)*.33,1.30),sy if k%2 else s2,(.92,.92,1.28),.05,sub=5,semente=k) for k,a in enumerate(np.linspace(0,5.236,6))]
    with grupo(G,'eletrons'): [bola(.085,(x,-.34,z),el,sub=3) for x,z in((-2.0,.10),(-1.72,.02),(-.35,-.62),(.02,-.70),(1.55,.60),(1.45,.85))]; bola(.17,(-1.86,-.05,-.06),pq,(1.3,.9,.8),.08,sub=4); bola(.18,(-.12,.0,-.86),f1,(1.2,.9,.9),.08,sub=4)
    with grupo(G,'agua'): [mol('h2o',(x,-.3,z),AT,1.05,a) for x,z,a in((-3.45,-1.0,.3),(-2.95,-1.3,-.4))]; [mol('o2',(x,-.3,z),AT,1.05,a) for x,z,a in((-2.15,-1.35,.5),(-1.65,-1.0,-.3))]
    with grupo(G,'protons'): [bola(.082,(x,-.3+R.uniform(-.1,.2),z),hp,sub=3) for x,z in((-1.2,-1.35),(-.65,-1.15),(-.1,-1.42),(.45,-1.15),(.95,-1.40),(1.5,-1.1),(1.95,-1.35),(2.35,-1.0),(2.7,-.80),(3.05,-1.25),(1.15,-.95),(.2,-1.6))]
    estudio((.3,-14,2.0),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.97,.9),4); rende('tilacoide-membrana',1340,680,pecas=G)
