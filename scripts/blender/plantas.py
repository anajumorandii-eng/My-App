from kit import *; import sys, numpy as np
# tecidos vegetais: a ponta que cresce, o tronco em anéis, o floema em corte e o anelamento
q=sys.argv[-1]; R=random.Random(6); limpa(); G={}
if q=='meristema':
    ap=tecido('ap','#8a5a9c','#dcb6e4',4,.35,.45,verniz=.4); jo=tecido('jo','#6f9a4c','#cfe8a2',4,.35,.45,verniz=.35); pc=tecido('pc','#3f7f86','#a4dcd8',4,.35,.4); md=tecido('md','#a8b86a','#eef3c4',3,.35,.5,verniz=.3); nu=tecido('nu','#4a2a66','#9a70bc',5,.3,.3); fora=tecido('fora','#3f6f30','#93c06a',3,.5,.35,fino=26,veio=('#2f5626',8,.03)); pa=tecido('pa','#a9c47c','#e6f3c2',5,.2,.5,verniz=.3); pe=tecido('pe','#c9d8a0','#f4fadc',3,.2,.5)
    # contornos em (x,z): cúpula, primórdios jovens e folhas novas que a protegem
    def eixo(P,W,n=60):
        out=[]
        for k in range(n+1):
            t=k/n*(len(P)-1); i=min(int(t),len(P)-2); f=t-i; f2=f*f*(3-2*f); out.append((P[i][0]+(P[i+1][0]-P[i][0])*f2,P[i][1]+(P[i+1][1]-P[i][1])*f,W[i]+(W[i+1]-W[i])*f2))
        return out
    F=[]
    for s in(-1,1):
        F.append(eixo([(s*.62,.1),(s*.98,.62),(s*.92,1.15),(s*.66,1.55)],[.34,.27,.20,.07])); F.append(eixo([(s*1.15,-1.1),(s*1.80,.0),(s*1.95,1.3),(s*1.45,2.35),(s*.72,3.0)],[.42,.36,.30,.22,.06]))
    def caule(x,z): w=.60*max(0,1-max(0,z-.25)/.62)**.5 if z>.25 else .60+(.25-z)*.42; return min(w,1.65)-abs(x) if z<.87 else -1
    def folha(x,z): return max(w-math.hypot(x-a,z-b) for f in F for a,b,w in f)
    def dentro(x,z): return max(caule(x,z) if z>-3.1 else -1,folha(x,z))
    pts=[]
    def cabe(x,z,d): return all((x-a)**2+((z-b)*(1 if e<.2 else .8))**2>((d+e)*.5)**2 for a,b,e in pts)
    for k in range(130000):
        x=R.uniform(-2.4,2.4); z=R.uniform(-3.05,3.1); 
        if dentro(x,z)<.055: continue
        c=caule(x,z); perto=math.hypot(x,z-.45); d=.128 if (c>0 and perto<.75) or c<=0 else .128+min(.15,(perto-.75)*.085)
        if cabe(x,z,d): pts.append((x,z,d))
    bs={}
    for i,(x,z,d) in enumerate(pts):
        c=caule(x,z); topo=c>0 and z>-.15 and math.hypot(x,z-.45)<.85; feixe=c>0 and not topo and .30<c<.62 and z<.1; m=ap if topo else pc if feixe else md if c>.6 else jo
        if folha(x,z)>0 and c<=0: m=jo if folha(x,z)<.16 or 1 else m
        alt=1.0 if topo or c<=0 else 1.35+(.8 if feixe else .25); kk=(m.name,i%5); b=bs.get(kk) or caixa(1,1,1,(0,0,-50),m,.50,.10,i%5+hash(m.name)%7,3); bs[kk]=b
        copia(b,(x,-.02+R.uniform(-.025,.025),z),(0,R.uniform(-.12,.12),0),(d*1.30/alt**.3,.34,d*1.30*alt**.72))
        if (topo or c<=0) or i%2: bola(d*(.27 if topo or c<=0 else .16),(x,-.19,z),nu,(1,.6,1),sub=3)
    # a metade de trás, inteira, dá volume ao corte
    def f(X,Y,Z):
        w=np.where(Z>.25,.60*np.sqrt(np.clip(1-(Z-.25)/.62,0,None)),np.minimum(1.65,.60+(.25-Z)*.42)); g=w+.05-np.hypot(X,Y); g=np.minimum(g,Z+3.1); g=np.minimum(g,.9-Z)
        for fo in F:
            for a,b,ww in fo[::3]: g=np.maximum(g,ww+.045-np.sqrt((X-a)**2+(Y*.62)**2+(Z-b)**2))
        return np.minimum(g+.02*ruido3(X,Y,Z,1.6,4),Y-.10)
    implicito(lambda X,Y,Z:np.minimum(f(X,Y+.08,Z)-.03,.10-Y),(-2.4,-.02,-3.1),(2.4,.12,3.15),.036,pa,2)
    implicito(f,(-2.4,.05,-3.1),(2.4,1.8,3.15),.045,fora,3)
    for k in range(70):
        fo=F[1 if k%2 else 3]; a,b,w=fo[R.randrange(8,56)]; s=1 if a>0 else -1; p=Vector((a+s*w*.95,.15,b)); L=R.uniform(.12,.30); tubo([p,p+Vector((s*L*.6,-.05,L*.3)),p+Vector((s*L,-.05,L*.75))],.014,pe,2)
    estudio((1.8,-12,2.4),(0,0,0),60); luz((0,-6,3),(0,0,0),170,(1,.95,.88),3); rende('meristema',1040,1240)
elif q=='tronco':
    al=tecido('al','#c9965a','#f4d9a4',2.2,.35,.25,fino=60,rug=.6,verniz=.05); no=tecido('no','#7a4a26','#b87c48',3,.35,.2,fino=60,rug=.6,verniz=.05); ce=tecido('ce','#8f5530','#cf9462',2.2,.35,.2,fino=60,rug=.6,verniz=.05); cb=tecido('cb','#5f9a4a','#c8ec9a',5,.3,.45,verniz=.6); fl=tecido('fl','#a8604a','#eab49a',5,.4,.4,verniz=.3); ca=tecido('ca','#4a3324','#a0795a',3,1,.1,fino=16,rug=.85,verniz=0,veio=('#2a1a12',4,.10)); rx=tecido('rx','#f0d8a8','#fff2d0',3,.2,.3,rug=.6,verniz=0); me=tecido('me','#5a3a22','#94683e',4,.5,.2)
    A0,A1=-1.95,-1.02   # fatia retirada, virada para a câmera
    def falta(X,Y): a=np.arctan2(Y,X); return np.minimum(a-A0,A1-a)*np.hypot(X,Y)
    forma=lambda X,Y:1+.035*np.sin(np.arctan2(Y,X)*3+.6)+.022*np.sin(np.arctan2(Y,X)*7)
    def anel(r0,r1,h0,h1,m,rug=0,passo=.042,abre=0):
        def f(X,Y,Z):
            r=np.hypot(X,Y)/forma(X,Y); g=np.minimum(np.minimum(r1-r,r-r0 if r0 else 9),np.minimum(h1-Z,Z-h0)); 
            if rug: th=np.arctan2(Y,X); g=np.minimum(g,r1-rug*(.5+.5*np.abs(np.sin(th*13+2.2*ruido3(X,Y,Z,.5,2))))**.5-r+.05*ruido3(X,Y,Z,2.2,7))
            return np.minimum(g,-falta(X,Y)-abre)
        implicito(f,(-r1*1.08,-r1*1.08,h0),(r1*1.08,r1*1.08,h1),passo,m,1)
    anel(0,.12,-1.3,.03,me); r=.12
    for k,w in enumerate((.30,.27,.33,.24,.30,.20,.28,.24)):
        anel(r,r+w-.06,-1.3,0,ce if k<4 else al); anel(r+w-.06,r+w,-1.3,.022,no); r+=w
    anel(r,r+.085,-1.3,.075,cb,passo=.032); rc=r+.085; anel(rc,rc+.24,-1.3,.03,fl); anel(rc+.24,rc+.72,-1.3,.05,ca,.26)
    for k in range(150):
        a=k*6.283/150+R.uniform(-.02,.02); a=a if a<math.pi else a-6.283
        if A0-.05<a<A1+.05: continue
        r0=R.uniform(.5,1.9); P=[(math.cos(a)*t*(1+.035*math.sin(a*3+.6)),math.sin(a)*t*(1+.035*math.sin(a*3+.6)),.004) for t in(r0,(r0+r)/2,r)]; tubo(P,.0055,rx,2)
    # o pedaço retirado, à frente: o câmbio entre xilema e floema
    estudio((1.2,-9.5,7.6),(0,-.1,-.3),60); luz((-2,-4,8),(0,0,0),260,(1,.93,.82),2); rende('tronco-aneis',1220,1000)
elif q=='floema':
    pa=tecido('pa','#4f8a5a','#bfe4ae',4,.4,.4,fino=22,veio=('#38663e',7,.035)); pl=tecido('pl','#c98f3c','#ffdf9c',5,.35,.35,verniz=.4); su=tecido('su','#e08a2a','#ffd68a',5,.2,.45,verniz=.8); cp=tecido('cp','#7a9f56','#dcefb4',4,.35,.45); nu=tecido('nu','#5f3f8c','#b697da',5,.3,.3,verniz=.4); mt=tecido('mt','#b5562f','#eda06a',5,.3,.3,veio=('#8a3a1e',9,.04)); xi=tecido('xi','#a8683a','#ecbd88',4,.45,.35,fino=22,veio=('#7f4a22',7,.04)); li=tecido('li','#8f3f24','#df8a58',5,.45,.25,verniz=.4); ag=tecido('ag','#63b0d2','#a4dcf0',1.6,.06,.4,rug=.12,verniz=1); re=tecido('re','#d9cf9a','#fffbe0',4,.2,.4)
    Zt=3.0
    def meia(x,y,r,m,corte=.25,esp=.075):
        def f(X,Y,Z):
            e=np.hypot(X-x,Y-y); g=np.minimum(np.minimum(r-e,e-(r-esp)),Zt-np.abs(Z)); a=(Y-y)+r*corte+.05*ruido3(X,Y,Z,1.5,4); return np.minimum(g,np.maximum(a,-(Zt-.35-np.abs(Z))*.9))
        implicito(f,(x-r-.05,y-r-.05,-Zt),(x+r+.05,y+r+.05,Zt),.034,m,2)
    TB=[(-.35,0,.70),(1.62,.05,.60)]
    for x,y,r in TB:
        meia(x,y,r,pa)
        for z in((-1.0,1.05) if x<0 else(-.1,)):
            o=bola(r-.05,(x,y,z),pl,(1,1,.14),sub=5)
            for k in range(19): a=k*2.4; d=(r-.12)*(k/19)**.5; c=bola(.058,(x+math.cos(a)*d,y+math.sin(a)*d,z),None,(1,1,5),sub=2); bpy.context.view_layer.update(); corta(o,c); bpy.data.objects.remove(c)
            liso(o)
        # muita sacarose perto da fonte, pouca perto do dreno
        b=bola(.062,(0,0,-50),su,ondula=.12,sub=3); n=0; P=[]
        while n<620:
            n+=1; z=Zt*.94*(1-2*R.random()); 
            if R.random()>.04+.96*((z/Zt+1)/2)**1.5: continue
            d=(r-.17)*R.random()**.5; a=R.uniform(0,6.283); p=Vector((x+math.cos(a)*d,y+math.sin(a)*d*.8,z))
            if all((p-u).length>.115 for u in P): P.append(p); copia(b,p,(n,n*2,n*.5),R.uniform(.8,1.25))
        for k in range(5): a=k*1.25; tubo([(x+math.cos(a+j*.4)*(r-.18),y+abs(math.sin(a+j*.4))*(r-.2),-Zt+.3+j*(2*Zt-.6)/8) for j in range(9)],.014,re,2)
    # células companheiras, com núcleo e mitocôndrias, coladas ao tubo
    for k,z in enumerate((-2.02,.02,2.05)):
        o=caixa(.62,.80,1.92,(.67,-.02,z),cp,.5,.07,k,5); c=caixa(.50,.80,1.70,(.67,-.36,z),None,.5,.07,k,5); bpy.context.view_layer.update(); corta(o,c); bpy.data.objects.remove(c); liso(o)
        bola(.185,(.67,-.12,z+.30*(-1)**k),nu,(1,.8,1.25),.05,sub=5)
        for j,(dx,dz) in enumerate(((-.12,-.50),(.12,.62),(.10,-.66),(-.12,.70),(.13,-.15))): mito(.16,.062,mt,None,None,None,corte=False,sub=4,loc=(.67+dx,-.10,z+dz*(-1)**k),rot=(0,1.2+j,0))
    # o vaso de xilema vizinho, de onde vem a água
    meia(-1.85,.0,.62,xi); tubo([(-1.85+math.cos(t)*.51,math.sin(t)*.51,-2.85+5.7*t/(6.283*12)) for t in[6.283*12*k/300 for k in range(301)]],.055,li,4); tubo([(-1.85,.08,-2.9+k*.29) for k in range(21)],.27,ag,8,[1+.05*math.sin(k*1.3) for k in range(21)])
    estudio((1.4,-11.5,4.6),(0,0,0),60); luz((0,-6,1),(0,0,0),190,(1,.95,.88),3); rende('floema-tubo',1040,1240)
elif q=='anel':
    ca=tecido('ca','#4a3324','#a0795a',3,1,.1,fino=16,rug=.85,verniz=0,veio=('#2a1a12',4,.10)); ma=tecido('ma','#d9a868','#fbe6b8',1.6,.25,.3,fino=50,rug=.45,verniz=.35); fl=tecido('fl','#b5583f','#f2b094',5,.45,.45,verniz=.5); fo=[tecido(f'fo{i}',a,b,3,.4,.4,veio=(v,5,.03),rug=.4) for i,(a,b,v) in enumerate((('#3f7a34','#93c866','#d4eaa4'),('#4f8a3a','#a8d878','#e4f4b8'),('#35682f','#7fb258','#c0dc94')))]; ga=tecido('ga','#5a3f2a','#a8825c',3,.8,.1,rug=.8,verniz=0); mu=tecido('mu','#5f8a3a','#b4d878',4,.8,.3)
    def f(X,Y,Z):
        th=np.arctan2(Y,X); r=np.hypot(X,Y); w=.92+.06*np.sin(th*3)+.10*np.clip((-Z-2.2)/1.2,0,1)**2*(1+.8*np.sin(th*5)); w=w+.36*np.exp(-((Z-.78)/.34)**2)*(1+.12*np.sin(th*6+1)); g=w-.13*(.5+.5*np.abs(np.sin(th*8+2*ruido3(X,Y,Z,.45,2))))**.5+.05*ruido3(X,Y,Z,2,7)-r
        borda=.06*ruido3(X,Y,Z,1.4,9); return np.minimum(np.minimum(g,2.9-np.abs(Z+.1)),np.maximum(Z-.46-borda,-Z-.62-borda))
    implicito(f,(-1.6,-1.6,-3.3),(1.6,1.6,3.3),.045,ca,1)
    implicito(lambda X,Y,Z:np.minimum(.735+.05*np.sin(np.arctan2(Y,X)*3)+.012*np.sin(np.arctan2(Y,X)*34+3*ruido3(X,Y,Z,.4,3))-np.hypot(X,Y),2.86-np.abs(Z+.1)),(-1,-1,-3.25),(1,1,3.25),.036,ma,1)
    for z,m in((.47,1),(-.63,-1)): tubo([(math.cos(a)*(.80 if m<0 else 1.00),math.sin(a)*(.80 if m<0 else 1.00),z+.035*math.sin(a*5)) for a in[6.283*k/40 for k in range(40)]],.075 if m>0 else .05,fl,5,fecha=True)
    # ramos e folhas acima do corte: a fonte continua produzindo
    def folha(p,d,tam,m,k):
        d=Vector(d).normalized(); lado=d.cross(Vector((0,-.55,1))).normalized(); nn=lado.cross(d).normalized(); V=[];Q=[]; nu,nv=15,9
        for i in range(nu):
            u=i/(nu-1); w=.36*math.sin(math.pi*u**.75)**.9*(1-.25*u)
            for j in range(nv): v=2*j/(nv-1)-1; V.append(p+d*u*tam+lado*w*v*tam+nn*(.10*abs(v)*w*2-.22*u*u+.015*math.sin(u*26)*abs(v))*tam)
        for i in range(nu-1):
            for j in range(nv-1): a=i*nv+j; Q.append((a,a+1,a+nv+1,a+nv))
        me=bpy.data.meshes.new('f'); me.from_pydata(V,[],Q); o=bpy.data.objects.new('f',me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.016*tam; s=o.modifiers.new('u','SUBSURF'); s.levels=s.render_levels=1; liso(o)
        tubo([p+d*u*tam+nn*(-.22*u*u+.012)*tam for u in(0,.25,.5,.75,.95)],.016*tam,fo[1],3,[1.6,1.2,1,.7,.3])
    for s,(a,z,L) in enumerate(((3.5,1.75,1.9),(-.35,2.15,2.0),(4.3,2.6,1.4),(-1.1,1.5,1.2))):
        p=Vector((math.cos(a)*.8,math.sin(a)*.8,z)); d=Vector((math.cos(a),math.sin(a)*.5,.55)).normalized(); P=[p,p+d*L*.4,p+d*L*.75+Vector((0,0,.12)),p+d*L+Vector((0,0,.3))]; tubo(P,.13,ga,6,[1.4,.9,.6,.3])
        for k in range(13):
            t=.30+.74*k/12; b=p+d*L*t+Vector((0,0,.28*t*t)); g=1 if k%2 else -1; e=Vector((-d.z,0,d.x)).normalized(); folha(b,d*.70+e*g*.95*(1.02-t*.75)+Vector((R.uniform(-.12,.12),R.uniform(-.55,.15),R.uniform(-.1,.15))),R.uniform(1.0,1.35),fo[(k+s)%3],k)
    estudio((2.2,-13,2.8),(0,0,0),60); luz((-2,-6,3),(0,0,0),200,(1,.94,.84),3); rende('anelamento',1040,1240)
