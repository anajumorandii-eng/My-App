from kit import *; import sys, numpy as np; from animais_util import *; from scipy.interpolate import PchipInterpolator as PI
# Anfioxo, peixe, ovo amniótico e os três corações
q=sys.argv[-1]; R=random.Random(4); limpa(); G={}
def perfil(P): f=PI([p[0] for p in P],[p[1] for p in P]); a,b=P[0][0],P[-1][0]; return lambda X:np.where((X>a)&(X<b),f(np.clip(X,a,b)),.001)
if q=='anfioxo':
    pe=T('pe','#d89a7a','#fde4d0',3,sss=.55,rel=.2,verniz=.8); mu=T('mu','#c8685a','#f8b8a4',4); no=T('no','#c8982c','#ffe8a0',4); ne=T('ne','#6a4a9a','#c4a8ea',4); fa=T('fa','#2f8f88','#a4ece0',4); it=T('it','#7a8a30','#d4dc90',5); fi=T('fi','#e0b8a0','#fff0e6',4,sss=.6); go=T('go','#e0a040','#ffe4a8',5); ci=T('ci','#c87a6a','#ffd0c0',4)
    hz=perfil([(-4.4,.05),(-4.0,.52),(-3,.92),(-1.4,1.05),(.6,1.0),(2.2,.72),(3.4,.40),(4.5,.04)]); ez=lambda X:.10*np.sin(X*.5)
    def d(X,Y,Z): h=hz(X); return (1-np.sqrt(((Z-ez(X))/h)**2+(Y/(h*.55+.02))**2))*h*.62
    B=((-4.6,-.05,-1.3),(4.6,.8,1.4))
    implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=d(X,Y,Z)),.075-k),Y+.0),*B,.03,pe,2)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(np.minimum((k:=d(X,Y,Z)-.075),.13-k),Y+.0),.20-np.abs(((X+np.abs(Z-ez(X)-.1)*.75)/.46)%1-.5)*.46+.0),*B,.026,mu,1)
    for s,a,b in((1,-3.4,4.4),(-1,.9,4.4)): 
        P=[(x,float(ez(np.array(x))+s*hz(np.array(x)))) for x in np.linspace(a,b,26)]; tubo([(x,.06,z+s*.05) for x,z in P],.07,fi,4,[.4+1.3*math.sin(math.pi*i/25)**.7 for i in range(26)])
    f=contorno([(p.x,p.z) for p in curva([(3.7,0,.12),(4.35,0,.50),(4.95,0,.34),(5.55,0,.02),(4.95,0,-.32),(4.35,0,-.46),(3.7,0,-.10),(3.7,0,.12)],6)[:-1]]); implicito(lambda X,Y,Z:np.minimum(.035-np.abs(Y-.05),f(X[:,0,:],Z[:,0,:])[:,None,:].repeat(X.shape[1],1)),(3.8,-.1,-.7),(5.75,.2,.75),.026,fi,2)
    xs=np.linspace(-4.25,4.55,50)
    with grupo(G,'notocorda'): P=[(x,-.02,float(ez(np.array(x)))+.24*min(1,max(.2,(4.6-x)/1.6))) for x in xs]; tubo(P,.15,no,8,[min(1,max(.35,(4.8-x)/1.4),) for x in xs]); [tubo([(x+.06,-.17*min(1,max(.35,(4.8-x)/1.4)),P[i][2]+.10),(x-.02,-.19*min(1,max(.35,(4.8-x)/1.4)),P[i][2]),(x+.06,-.17*min(1,max(.35,(4.8-x)/1.4)),P[i][2]-.10)],.014,go,2) for i,x in enumerate(xs) if x<3.6]
    with grupo(G,'tubo'): P=[(x,-.02,float(ez(np.array(x)))+.24*min(1,max(.2,(4.6-x)/1.6))+.23*min(1,max(.4,(4.8-x)/1.4))) for x in xs[2:]]; tubo(P,.075,ne,7,[1.5 if i<2 else 1 for i in range(len(P))])
    with grupo(G,'faringe'):
        for i in range(30):
            x=-3.35+i*.118; h=.62*math.sin(math.pi*min(1,(i+4)/34))**.45; z0=float(ez(np.array(x)))+.02; tubo([(x,-.06,z0),(x-.10,-.20,z0-h*.5),(x-.24,-.06,z0-h)],.028,fa,3)
        P=[(-3.4+i*.12,-.06,float(ez(np.array(-3.4+i*.12)))+.03) for i in range(31)]; tubo(P,.05,fa,4); P=[(-3.58+i*.12,-.06,float(ez(np.array(-3.4+i*.12)))+.02-.62*math.sin(math.pi*min(1,(i+4)/34))**.45) for i in range(30)]; tubo(P,.055,fa,4)
        tubo(curva([(.20,-.04,-.22),(.8,-.05,-.18),(1.6,-.04,-.14),(2.3,-.03,-.22),(2.7,-.02,-.36)],8),.17,it,7,[1.2-.6*i/32 for i in range(33)]); tubo(curva([(.5,-.12,-.30),(-.1,-.2,-.42),(-.8,-.2,-.52)],6),.12,it,6,[1.1-.6*i/12 for i in range(13)])
    for k in range(9): x=-1.4+k*.36; bola(.10,(x,-.06,-.80+.05*abs(k-4)*.5+float(ez(np.array(x)))),go,(1.2,.8,.8),.1,sub=3,semente=k)
    for k in range(11): a=2.5+k*.13; tubo(curva([(-4.0,-.05,-.18-.03*k),(-4.0+math.cos(a)*.32,-.14,-.2-.03*k+math.sin(-a)*.22-.06),(-4.0+math.cos(a)*.58,-.12,-.32-.05*k)],4),.022,ci,3,[1-.6*i/8 for i in range(9)])
    estudio((.4,-16,1.4),(0,0,0),60); luz((0,-7,1),(0,0,0),230,(1,.94,.9),4); rende('anfioxo',1480,480,pecas=G)
elif q=='peixe':
    pe=T('pe','#3f7a8a','#b8dcd8',2.2,rel=.4,verniz=.9,rug=.25); ba=T('ba','#d8c8a0','#fff6dc',3,verniz=.9); ca=T('ca','#c87868','#fbc8b8',4); br=T('br','#a81f28','#ff7a6c',5); ar=T('ar','#d8b098','#fff0e0',4); co=T('co','#6a1f4a','#d06a9a',5); ve=T('ve','#3a4a9a','#98a8f0',5); os_=T('os','#d8ccb0','#fffaec',4); bx=T('bx','#a8b8cc','#ffffff',3,verniz=1,rug=.12); fg=T('fg','#6a2a1c','#c06a50',4); it=T('it','#c88a4a','#ffdca0',4); go=T('go','#d8a030','#ffe89c',4); nd=T('nd','#c8783a','#ffcf94',3,sss=.5); ol=T('ol','#e8d8a0','#fff8d8',4,verniz=1,rug=.1); pu=T('pu','#08080c','#24242c',4,verniz=1)
    h=perfil([(-4.0,.05),(-3.6,.50),(-2.8,.98),(-1.6,1.36),(-.2,1.40),(1.4,1.02),(2.7,.50),(3.3,.38),(3.7,.44)]); z0=lambda X:.10*np.cos((X+.4)*.5)-.05
    def d(X,Y,Z): H=h(X); t=H*.46+.02; return (1-np.sqrt(((Z-z0(X))/H)**2+(Y/t)**2))*t*1.25
    J=contorno([(p.x,p.z) for p in curva([(a,0,b) for a,b in [(-2.72,.62),(-1.8,.98),(-.3,1.06),(1.3,.74),(2.25,.28),(1.5,-.35),(.2,-.78),(-1.3,-.95),(-2.4,-.72),(-2.95,-.15),(-2.72,.62)]],5)[:-1]])
    esc=lambda X,Z:np.abs(np.sin((X*1.0+Z*.9)*13))*np.abs(np.sin((X*1.0-Z*.9)*13))
    B=((-4.1,-.8,-1.6),(3.75,.8,1.6)); jan=lambda X,Y,Z:np.where(Y<.05,-J(X[:,0,:],Z[:,0,:])[:,None,:].repeat(X.shape[1],1),9)
    f=lambda X,Y,Z:np.minimum(np.minimum((k:=d(X,Y,Z)+.022*esc(X,Z)*(X>-2.4)),.10-k),jan(X,Y,Z))
    implicito(lambda X,Y,Z:np.minimum(f(X,Y,Z),Z+.45+.12*np.sin(X)),*B,.028,pe,0); implicito(lambda X,Y,Z:np.minimum(f(X,Y,Z),-Z-.44-.12*np.sin(X)),*B,.028,ba,0)
    implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=d(X,Y,Z)-.10),.10-k),np.minimum(jan(X,Y,Z)-.02,9)),*B,.032,ca,1)
    implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=d(X,Y,Z)-.10),.05-k),Y-.05),*B,.036,ca,1)
    # coluna e costelas
    for k in range(34): x=-2.7+k*.18; z=float(z0(np.array(x)))+.60*float(h(np.array(x)))/1.4; bola(.085*(1-.012*k),(x,.10,z),os_,(.85,1,1),.05,sub=3,semente=k%5); (tubo([(x,.12,z),(x+.10,.12,z+.30*float(h(np.array(x)))/1.4)],.018,os_,2,[1,.5])); (tubo([(x,.22,z),(x+.10,.42*float(h(np.array(x)))/1.4+.05,z-.45),(x+.16,.36*float(h(np.array(x)))/1.4,z-.85)],.020,os_,2,[1,1,.4]) if k<17 else tubo([(x,.12,z),(x+.10,.12,z-.28*float(h(np.array(x)))/1.4)],.018,os_,2,[1,.5]))
    with grupo(G,'bexiga'): implicito(lambda X,Y,Z:funde(elip(X,Y,Z,(-.75,-.04,.34),(.72,.30,.24)),elip(X,Y,Z,(.55,-.02,.26),(.70,.26,.20)),.1),(-1.6,-.5,0),(1.4,.4,.7),.026,bx,2)
    with grupo(G,'visceras'):
        implicito(lambda X,Y,Z:funde(elip(X,Y,Z,(-1.25,-.05,-.18),(.55,.36,.30)),elip(X,Y,Z,(-.75,-.08,-.38),(.60,.32,.24)),.12)+.03*ruido3(X,Y,Z,2,3),(-2,-.6,-.8),(.1,.5,.3),.026,fg,2)
        tubo(curva([(-1.4,-.12,.08),(-.6,-.28,-.02),(.2,-.30,-.10),(.55,-.26,-.32),(.1,-.36,-.44),(-.35,-.32,-.62),(.4,-.30,-.68),(1.1,-.2,-.42),(1.55,-.12,-.55)],7),.105,it,7,[1.5-.8*i/56 for i in range(57)]); implicito(lambda X,Y,Z:elip(X,Y,Z,(1.05,-.05,-.08),(.75,.24,.16))+.03*ruido3(X,Y,Z,3,3),(.2,-.4,-.4),(2,.3,.2),.024,go,2)
    with grupo(G,'branquias'):
        for a in range(4):
            x=-2.55+a*.21; P=curva([(x+.12,-.16-.03*a,.50),(x-.06,-.30-.03*a,.18),(x-.08,-.32-.03*a,-.18),(x+.08,-.22-.03*a,-.52)],7); tubo(P,.042,ar,4)
            for i,p in enumerate(P[1:-1]): 
                for w in(0,1): tubo([p,p+Vector((.16,-.05-.05*w,.02)),p+Vector((.30-.05*w,.0-.07*w,-.05))],.017,br,2,[1,1,.5])
    with grupo(G,'coracao'):
        bola(.20,(-1.98,-.22,-.72),co,(1.1,.9,.9),.06,sub=4); bola(.17,(-1.66,-.20,-.62),ve,(1.1,.9,.9),.1,sub=4); tubo(curva([(-1.5,-.18,-.60),(-1.2,-.10,-.62),(-.9,0,-.60)],4),.06,ve,5); tubo(curva([(-2.12,-.24,-.70),(-2.32,-.28,-.66),(-2.46,-.30,-.52)],4),.075,ve,6,[1.3-.05*i for i in range(9)])
    # cabeça: olho, boca e opérculo aberto
    bola(.21,(-3.10,-.40,.26),ol,(1,.45,1),sub=4); bola(.12,(-3.12,-.49,.26),pu,(1,.35,1),sub=4); tubo(curva([(-3.96,-.06,-.02),(-3.74,-.23,-.12),(-3.45,-.33,-.17)],5),.025,pu,3)
    # nadadeiras: membrana pelo contorno e raios
    def nad(C,y,raiz,n,t=.03): 
        P=[(p.x,p.z) for p in curva([(a,0,b) for a,b in C+[C[0]]],5)[:-1]]; g=contorno(P); xs=[p[0] for p in P]; zs=[p[1] for p in P]; implicito(lambda X,Y,Z:np.minimum(t-np.abs(Y-y),g(X[:,0,:],Z[:,0,:])[:,None,:].repeat(X.shape[1],1)),(min(xs)-.1,y-.1,min(zs)-.1),(max(xs)+.1,y+.1,max(zs)+.1),.022,nd,1)
        for i in range(n): u=(i+.5)/n; a=Vector((raiz[0][0]*(1-u)+raiz[1][0]*u,y-t,raiz[0][1]*(1-u)+raiz[1][1]*u)); b=Vector((raiz[2][0]*(1-u)+raiz[3][0]*u,y-t,raiz[2][1]*(1-u)+raiz[3][1]*u)); tubo([a,a.lerp(b,.5),b],.018,ar,2,[1.2,1,.5])
    nad([(3.45,.35),(4.2,1.05),(4.95,1.42),(4.62,.62),(4.45,.05),(4.62,-.55),(4.95,-1.30),(4.2,-.95),(3.45,-.32)],0,[(3.5,.28),(3.5,-.28),(4.75,1.22),(4.75,-1.12)],13)
    nad([(-1.2,1.38),(-.7,2.05),(.1,2.0),(1.0,1.62),(1.75,1.0),(1.0,1.05),(0,1.32)],0,[(-1.05,1.35),(1.55,.95),(-.72,1.98),(1.62,1.08)],13); nad([(1.4,-.92),(1.65,-1.45),(2.2,-1.30),(2.65,-.62),(2.0,-.62)],0,[(1.45,-.85),(2.5,-.58),(1.68,-1.38),(2.4,-.98)],7); nad([(-.75,-1.25),(-.55,-1.85),(.05,-1.75),(.25,-1.25)],-.12,[(-.65,-1.25),(.1,-1.25),(-.5,-1.78),(.05,-1.68)],6)
    estudio((.4,-16,1.6),(.3,0,0),60); luz((0,-7,1),(.3,0,0),230,(1,.95,.9),4); rende('peixe-corte',1420,640,pecas=G)
elif q=='ovo':
    ca=T('ca','#c8a884','#fbeeda',5,rel=.5,fino=60,sss=.3); mb=T('mb','#e8d8c8','#ffffff',3,sss=.5,rel=.1); cl=T('cl','#d0dce4','#f8fcff',3,sss=.6,rel=.08); ge=T('ge','#d87a14','#ffd45c',2.4,rel=.2,verniz=1); am=T('am','#6fa0c8','#dcf0ff',3,sss=.5,rel=.1); al=T('al','#c87a8a','#fbd0d8',3,sss=.5); va=T('va','#a81f28','#f4685c',5); em=T('em','#d88a78','#ffd8c8',4,sss=.5); ol=T('ol','#14141c','#3c3c4c',4,verniz=1)
    ov=lambda X,Y,Z:(1-np.sqrt((X/(2.75))**2+(Y/(2.05-.12*X))**2+(Z/(2.05-.12*X))**2))*2.05+.006*ruido3(X,Y,Z,3,4)
    B=((-2.9,-.1,-2.5),(2.9,2.5,2.5)); cut=lambda Y:Y+.0
    for a,b,m,s in((0,.13,ca,0),(.13,.19,mb,1),(.19,2.6,cl,0)):
        implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=ov(X,Y,Z))-a-.004,b-k),np.minimum(Y+(.02 if a<.19 else -.10),np.minimum(-elip(X,Y,Z,(-2.75,.2,.15),(.72,1.0,1.05)) if a>.1 else 9,np.where(a>.18,np.minimum(-elip(X,Y,Z,(.95,.1,-.42),(1.42,1.1,1.30))-.02,np.minimum(-elip(X,Y,Z,(-.55,.1,.48),(1.30,1.0,1.02))-.02,-elip(X,Y,Z,(.72,.10,1.12),(1.16,.80,.58))-.01)),9)))),*B,.045,m,1)
    with grupo(G,'vitelo'):
        bola(1.20,(1.02,.30,-.48),ge,(1.10,.95,1.0),.02,sub=5)
        for k in range(11):
            a=2.1+k*.33; P=[Vector((1.02+math.cos(a+.10*math.sin(t*5+k))*1.32*math.sin(t),.30-1.15*math.cos(t),-.48+math.sin(a+.10*math.sin(t*5+k))*1.20*math.sin(t))) for t in[.15+.12*i for i in range(9)]]; tubo(P,.030,va,3,[1.3-.1*i for i in range(9)])
    with grupo(G,'alantoide'):
        implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=elip(X,Y,Z,(.72,.10,1.12),(1.12,.75,.55))+.03*ruido3(X,Y,Z,1.6,4)),.10-k),Y+.0),(-.6,-.1,.4),(2.1,1.1,1.9),.03,al,2)
        for k in range(6): x=.0+k*.28; tubo(curva([(x*.9+.05,-.02,.70),(x,.32,.95),(x+.1,.42,1.25),(x*.95+.1,.2,1.56)],4),.024,va,3)
    with grupo(G,'embriao'):
        implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=elip(X,Y,Z,(-.55,.10,.42),(1.16,.95,.92))),.075-k),Y+.0),(-1.8,-.1,-.6),(.7,1.2,1.5),.028,am,2)
        cx,cz=-.55,.42; esp=[(cx-.32,.05,cz+.12),(cx-.02,.12,cz+.56),(cx+.42,.12,cz+.42),(cx+.62,.10,cz-.02),(cx+.42,.06,cz-.42),(cx+.0,.0,cz-.56),(cx-.30,-.04,cz-.48)]; P=curva(esp,8); n=len(P)
        implicito(lambda X,Y,Z:__import__('functools').reduce(lambda a,b:funde(a,b,.10),[cone(X,Y,Z,P[i],P[min(i+5,n-1)],.27*(1-.80*i/n)**.8,.27*(1-.80*min(i+5,n-1)/n)**.8) for i in range(0,n-1,5)]+[elip(X,Y,Z,(cx-.42,.02,cz+.10),(.40,.34,.34)),elip(X,Y,Z,(cx-.70,-.04,cz-.08),(.16,.14,.12)),cone(X,Y,Z,(cx+.20,-.08,cz+.28),(cx-.02,-.30,cz-.02),.11,.07),cone(X,Y,Z,(cx+.32,-.08,cz-.18),(cx+.02,-.28,cz-.26),.12,.07)])+.01*ruido3(X,Y,Z,3,3),(cx-1.1,-.5,cz-.95),(cx+1.1,.6,cz+1.0),.024,em,2)
        bola(.135,(cx-.50,-.26,cz+.13),ol,(1,.5,1),sub=4); bola(.03,(cx-.54,-.335,cz+.17),mb,sub=2)
        for i in range(8,n-6,3): p=P[i]; t=(P[i+1]-P[i-1]).normalized(); u=Vector((t.z,0,-t.x)); r=.27*(1-.80*i/n)**.8; s=1 if (p+u-Vector((cx,0,cz))).length>(p-u-Vector((cx,0,cz))).length else -1; bola(.040,p+u*s*r*.82+Vector((0,-.10,0)),mb,sub=2)
        tubo(curva([(cx+.10,-.12,cz-.25),(cx+.5,-.06,cz-.62),(cx+.95,-.10,cz-.66)],6),.06,va,5)
    estudio((.4,-13,1.8),(0,0,0),60); luz((0,-6,1),(0,0,0),190,(1,.95,.9),3.5); rende('ovo-amniotico',1260,980,pecas=G)
elif q=='coracoes':
    mu=T('mu','#9a2f34','#f08a80',3,rel=.45,verniz=.7); ve=T('ve','#2a4a9a','#8aa8f4',4,verniz=.8); at=T('at','#b81420','#ff6a5c',4,verniz=.8); mi=T('mi','#6a2f8a','#c48ae0',4,verniz=.8); va=T('va','#d8a898','#ffeee4',4)
    def cor_(nome,cx,corpo,cam,vasos):
        """Coração aberto: músculo com as câmaras escavadas, e cada câmara forrada pela cor do sangue."""
        with grupo(G,nome):
            tudo=lambda X,Y,Z:__import__('functools').reduce(np.maximum,[elip(X-cx,Y,Z,c,r) for c,r,_ in cam]+[cone(X-cx,Y,Z,a,b,ra,rb) for a,b,ra,rb,_ in vasos.get('furo',[])])
            fc=lambda X,Y,Z:__import__('functools').reduce(lambda a,b:funde(a,b,.16),[elip(X-cx,Y,Z,c,r) for c,r in corpo])+.025*ruido3(X,Y,Z,2,5)
            implicito(lambda X,Y,Z:np.minimum(np.minimum(fc(X,Y,Z),-tudo(X,Y,Z)),Y+.0),(cx-1.7,-.1,-2.2),(cx+1.7,1.3,2.0),.034,mu,2)
            for c,r,m in cam: implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=elip(X-cx,Y,Z,c,r)+.02*ruido3(X,Y,Z,3,5)),.06-k),Y-.02),(cx+c[0]-r[0]-.1,0,c[2]-r[2]-.1),(cx+c[0]+r[0]+.1,1.2,c[2]+r[2]+.1),.026,m,2)
            for a,b,ra,rb,m in vasos.get('furo',[]): implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=cone(X-cx,Y,Z,a,b,ra,rb)),.05-k),Y-.01),(cx+min(a[0],b[0])-.4,0,min(a[2],b[2])-.4),(cx+max(a[0],b[0])+.4,.5,max(a[2],b[2])+.4),.024,m,1)
            for P,r,m in vasos['tubos']: P=[(cx+x,y,z) for x,y,z in P]; tubo(curva(P,6),r,m,8)
    cor_('peixe',-3.7,[((0,.1,.75),(.78,.62,.62)),((.05,.1,-.55),(.80,.66,.86))],[((0,.05,.78),(.54,.45,.40),ve),((.05,.05,-.52),(.42,.40,.52),ve)],{'furo':[((.02,.05,.5),(.04,.05,-.2),.16,.16,ve)],'tubos':[([(.5,.2,.9),(.95,.25,1.0),(1.35,.3,.9)],.18,ve),([(-.42,.1,-.75),(-.85,.1,-.55),(-1.05,.12,-.05),(-1.10,.15,.6)],.17,ve)]})
    cor_('anfibio',0,[((-.58,.1,.72),(.72,.6,.62)),((.58,.1,.72),(.72,.6,.62)),((0,.1,-.55),(.98,.72,.98))],[((-.60,.05,.74),(.46,.42,.40),ve),((.60,.05,.74),(.46,.42,.40),at),((0,.05,-.50),(.60,.46,.62),mi)],{'furo':[((-.50,.05,.5),(-.25,.05,-.1),.15,.15,ve),((.50,.05,.5),(.25,.05,-.1),.15,.15,at)],'tubos':[([(-.95,.3,.95),(-1.2,.35,1.4),(-1.25,.35,1.8)],.17,ve),([(.95,.3,.95),(1.2,.35,1.4),(1.25,.35,1.8)],.15,at),([(0,-.02,.35),(0,-.10,.9),(-.10,-.08,1.35),(-.35,-.02,1.75)],.17,mi)]})
    cor_('mamifero',3.85,[((-.60,.1,.70),(.72,.6,.62)),((.62,.1,.70),(.72,.6,.62)),((-.45,.1,-.50),(.82,.70,.92)),((.42,.1,-.62),(.90,.74,1.18))],[((-.64,.05,.74),(.46,.42,.40),ve),((.66,.05,.74),(.46,.42,.40),at),((-.54,.05,-.46),(.40,.44,.62),ve),((.46,.05,-.60),(.37,.42,.76),at)],{'furo':[((-.60,.05,.5),(-.56,.05,-.1),.15,.15,ve),((.62,.05,.5),(.52,.05,-.1),.15,.15,at)],'tubos':[([(-1.0,.3,.95),(-1.18,.35,1.4),(-1.20,.35,1.85)],.18,ve),([(1.05,.3,.9),(1.45,.35,1.05),(1.75,.35,1.0)],.14,at),([(-.30,-.02,.15),(-.22,-.12,.8),(.05,-.08,1.35),(.55,.05,1.62),(.95,.15,1.60)],.17,ve),([(.20,.02,.2),(.10,.05,.9),(-.10,.12,1.55),(-.45,.2,1.95),(-.85,.3,1.75)],.18,at)]})
    estudio((.6,-17,1.8),(0,0,0),60); luz((0,-7,1),(0,0,0),230,(1,.94,.9),4); rende('coracoes',1480,620,pecas=G)
