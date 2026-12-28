from kit import *; import sys, numpy as np; from animais_util import *
# Minhoca, artrópodes, aranha e estrela-do-mar
q=sys.argv[-1]; R=random.Random(4); limpa(); G={}
if q in('minhoca','anel'):
    cu=T('cu','#a85a4a','#f0b8a0',4,rel=.3,verniz=.8); cl=T('cl','#c87a50','#ffd8b0',4,verniz=.8); ci=T('ci','#c03f36','#f89a84',4); lo=T('lo','#a82f30','#f07a6a',3,rel=.6,fino=30); ce=T('ce','#c8a07a','#fbe6c8',4,sss=.45); tr=T('tr','#8a6a30','#dcb874',4); va=T('va','#a01520','#f05a58',5); ne=T('ne','#c8b040','#fff0a0',4); nf=T('nf','#3f7fa8','#a8dcf0',5); se=T('se','#e8dcc0','#fffaf0',4,alfa=.96,sss=.5); sd=T('sd','#4a3018','#a8804c',4); so=T('so','#4a3624','#9a7a54',3,rel=.9,sss=.05,verniz=.1)
    if q=='minhoca':
        # corpo reto à direita, em corte de lado; a ponta esquerda inteira, com clitelo
        eixo=lambda X:.16*np.sin(X*.75); seg=.40
        def corpo(X,Y,Z): 
            r=1.0*np.clip((X+5.2)/1.1,0,1)**.5*np.clip((5.2-X)/.9,0,1)**.5; r=r*(1+.06*np.clip(1.15-np.abs(X+2.05)*1.5,0,1)**.4); s=np.abs(np.sin(math.pi*X/seg)); cli=(np.abs(X+2.05)<.72); return r-(.075*(1-s**.45))*np.where(cli,.35,1)-np.sqrt(Y*Y+(Z-eixo(X))**2)
        aberto=lambda X,Y,Z:np.maximum(Y+.10,-X-.92+.10*np.sin(Z*5))
        B=((-5.3,-1.2,-1.4),(5.3,1.2,1.4))
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=corpo(X,Y,Z)),.10-d),np.minimum(aberto(X,Y,Z),np.where(np.abs(X+2.05)<.72,-9,9))),*B,.036,cu,1)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=corpo(X,Y,Z)),.10-d),.74-np.abs(X+2.05)),(-2.9,-1.3,-1.3),(-1.2,1.3,1.3),.034,cl,1)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=corpo(X,Y,Z)-.10),.07-d),aberto(X,Y,Z)),(-1.4,-1.2,-1.4),(5.2,1.2,1.4),.034,ci,1)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=corpo(X,Y,Z)-.17),.13-d),aberto(X,Y,Z)),(-1.4,-1.2,-1.4),(5.2,1.2,1.4),.034,lo,1)
        # septos: um por anel, com o intestino atravessando
        for k in range(-2,12):
            x=k*seg; r=float(corpo(np.array(x+.2),np.array(0.),np.array(eixo(np.array(x)))))-.26
            if r>.2 and x>-.9: implicito(lambda X,Y,Z:np.minimum(np.minimum(.030-np.abs(X-x-.05*np.sin(Z*4)),r+.03-np.hypot(Y,Z-eixo(np.array(x)))),np.minimum(Y+.02,np.hypot(Y,Z-eixo(np.array(x)))-.30)),(x-.15,-.1,-1.2),(x+.15,1.1,1.2),.022,se,1)
        with grupo(G,'intestino'):
            P=[(x,-.02,float(eixo(np.array(x)))) for x in np.arange(-1.0,4.75,.1)]; tubo(P,.30,tr,10,[1+.13*math.sin((p[0])*2*math.pi/seg+1.5) for p in P])
        with grupo(G,'vasos'):
            tubo([(x,-.10,float(eixo(np.array(x)))+.50) for x in np.arange(-.95,4.7,.15)],.075,va,6,[1+.25*math.sin(i*2.1) for i in range(len(np.arange(-.95,4.7,.15)))]); tubo([(x,-.10,float(eixo(np.array(x)))-.44) for x in np.arange(-.95,4.7,.15)],.045,va,5)
            for k in range(5):
                x=-.78+k*seg; z=float(eixo(np.array(x))); tubo(curva([(x,-.12,z+.50),(x+.03,-.36,z+.28),(x+.03,-.40,z-.05),(x+.02,-.34,z-.30),(x,-.12,z-.44)],5),.075,va,6,[.6+.6*math.sin(math.pi*i/20) for i in range(21)])
        P=[(x,-.10,float(eixo(np.array(x)))-.60) for x in np.arange(-.95,4.7,.1)]; tubo(P,.05,ne,5)
        for k in range(-2,12): x=(k+.5)*seg; (bola(.085,(x,-.12,float(eixo(np.array(x)))-.60),ne,(1.3,1,.9),.05,sub=3))
        for k in range(3,11): x=(k+.5)*seg; z=float(eixo(np.array(x))); tubo(curva([(x-.10,-.15,z-.33),(x+.08,-.24,z-.24),(x-.06,-.28,z-.40),(x+.10,-.22,z-.50),(x+.02,-.12,z-.72)],5),.028,nf,4)
        for k in range(-12,12):
            x=(k+.5)*seg
            if -2.8<x<-1.3 or x>-1.0: continue
            z=float(eixo(np.array(x))); 
            for a in(-.75,-.95): r=.98*min(1,max(0,(x+5.2)/1.1))**.5; p=Vector((x,-math.cos(a)*r,z+math.sin(a)*r)); d=Vector((0,-math.cos(a),math.sin(a))); tubo([p-d*.05,p+d*.12],.018,sd,3,[1,.4])
        estudio((.8,-16,2.4),(0,0,0),60); luz((0,-7,1),(0,0,0),230,(1,.94,.88),4); rende('minhoca-metameros',1460,520,pecas=G)
    else:
        prof=lambda Y:np.minimum(Y+.0,2.4-Y); rr=lambda X,Y,Z:np.hypot(X,Z)
        def camada(a,b,m,s=0): implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=2.2-rr(X,Y,Z)+.05*ruido3(X,Y,Z,.8,3)-.05*(1-np.abs(np.sin(math.pi*(Y-.35)/.8))**.5))-a,b-d),prof(Y)-s),(-2.4,-.1,-2.4),(2.4,2.5,2.4),.04,m,1)
        camada(0,.09,cu); camada(.09,.27,ci,.01)
        # músculo longitudinal em feixes de pena
        def feixes(X,Y,Z):
            a=np.arctan2(X,Z); d=2.2-rr(X,Y,Z)+.05*ruido3(X,Y,Z,.8,3); viva=np.minimum(np.abs(a)-.10,np.minimum(math.pi-np.abs(a)-.12,np.minimum(np.abs(np.abs(a)-1.75)-.06,np.abs(np.abs(a)-2.45)-.06)))*1.6
            return np.minimum(np.minimum(np.minimum(d-.27,.80+.05*np.sin(a*30)-d),viva),np.minimum(prof(Y)-.01,.10-.0+.09*np.cos(a*46)+(d<.42)*.2))
        implicito(feixes,(-2.2,-.1,-2.2),(2.2,2.5,2.2),.03,lo,1)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=2.2-rr(X,Y,Z))-.86,.93-d),prof(Y)-.04),(-1.5,0,-1.5),(1.5,2.5,1.5),.04,ce,2)
        implicito(lambda X,Y,Z:np.minimum(1.34-rr(X,Y,Z),.05-np.abs(Y-2.2)),(-1.5,2.0,-1.5),(1.5,2.4,1.5),.04,se,1)
        def intest(X,Y,Z):
            r=np.hypot(X,Z-.02); fora=.74+.03*np.sin(np.arctan2(Z,X)*9)-r; tif=np.maximum(cone(X,Y*0,Z,(0,0,.75),(0,0,.18),.13,.17),-9); return np.minimum(np.maximum(np.minimum(fora,.17+.025*np.sin(np.arctan2(Z,X)*26)-fora),np.minimum(tif,fora)),prof(Y)+.10)
        with grupo(G,'intestino'): implicito(intest,(-1,-.15,-1),(1,2.4,1),.026,tr,2)
        with grupo(G,'vasos'):
            tubo([(0,-.12,1.02),(0,1,1.02),(0,2.2,1.02)],.15,va,8); tubo([(0,-.10,-.92),(0,1,-.92),(0,2.2,-.92)],.085,va,7); tubo([(0,-.06,-1.32),(0,1,-1.32),(0,2.2,-1.32)],.05,va,6)
        tubo([(0,-.10,-1.12),(0,1,-1.12),(0,2.2,-1.12)],.11,ne,7)
        with grupo(G,'nefridios'):
            for s in(-1,1): tubo(curva([(s*.62,-.02,-.72),(s*.95,-.10,-.52),(s*1.12,-.08,-.18),(s*.95,-.10,.10),(s*1.14,-.08,.38),(s*1.0,-.06,.62),(s*1.20,-.02,.30),(s*1.22,.0,-.30),(s*1.42,-.04,-.70),(s*1.62,-.05,-1.42)],6),.055,nf,5); bola(.10,(s*.60,-.05,-.74),nf,(1.3,1,.8),.1,sub=3)
        for a in(1.75,1.86,2.45,2.56):
            for s in(-1,1): d=Vector((s*math.sin(a),0,math.cos(a))); tubo([d*1.35+Vector((0,-.05,0)),d*2.0+Vector((0,-.07,0)),d*2.5+Vector((0,-.05,0))],.038,sd,4,[.7,1,.4])
        estudio((2.6,-11,2.6),(0,.6,0),60); luz((0,-6,1),(0,0,0),190,(1,.94,.88),3); rende('minhoca-corte',1080,1020,pecas=G)
elif q=='gafanhoto':
    qu=T('qu','#5f7a2a','#c8d870',3,rel=.45,verniz=.7); q2=T('q2','#8a7a30','#e8d888',4,verniz=.7); as_=T('as_','#a8803c','#f0d898',2.5,rel=.5,veio=('#6a4a1c',7,.04)); ol=T('ol','#5a2f18','#b8784a',5,verniz=1,rug=.15); pe=T('pe','#7a8a30','#dce088',4,verniz=.6); es=T('es','#4a2a14','#8a5a30',4); an=T('an','#a87840','#f0c888',4)
    with grupo(G,'cabeca'):
        implicito(lambda X,Y,Z:funde(elip(X,Y,Z,(-2.75,0,.18),(.42,.42,.62)),elip(X,Y,Z,(-2.95,0,-.28),(.28,.30,.34)),.16)+.012*ruido3(X,Y,Z,2,3),(-3.5,-.6,-.9),(-2.1,.6,1),.028,qu,2)
        for s in(-1,1): bola(.17,(-2.85,s*.33,.38),ol,(.85,.7,1.25),sub=4)
        for s in(-1,1): tubo(curva([(-3.0,s*.14,.62),(-3.4,s*.25,1.05),(-3.9,s*.35,1.25),(-4.5,s*.45,1.30)],8),.04,an,4,[1-.55*i/24 for i in range(25)])
        for k in range(3): tubo(curva([(-3.05+k*.10,-.22,-.40),(-3.10+k*.12,-.32,-.62),(-3.02+k*.14,-.28,-.82)],4),.035,q2,4)
    with grupo(G,'torax'):
        implicito(lambda X,Y,Z:funde(np.minimum(elip(X,Y,Z,(-1.75,0,.20),(.95,.56,.80)),X+2.55),elip(X,Y,Z,(-1.0,0,.0),(.85,.52,.62)),.12)-.03*(np.abs(X+1.75)<.03)-.03*(np.abs(X+1.35)<.03)+.012*ruido3(X,Y,Z,2,5),(-2.9,-.8,-.9),(.1,.8,1.2),.028,qu,2)
        def pata(P,rs,m=pe): 
            for a,b,ra,rb in zip(P,P[1:],rs,rs[1:]): tubo([Vector(a),Vector(a).lerp(Vector(b),.5),Vector(b)],1,m,6,[ra,(ra+rb)/2,rb]); bola(rb*1.25,b,m,sub=3)
        for s in(-1,1):
            pata([(-1.95,s*.38,-.42),(-2.35,s*.95,-.35),(-2.55,s*1.10,-1.30),(-2.95,s*1.18,-1.52)],[.13,.10,.055,.035]); pata([(-1.35,s*.38,-.45),(-1.15,s*1.0,-.40),(-1.25,s*1.15,-1.32),(-1.62,s*1.25,-1.52)],[.13,.10,.055,.035])
            # pata do salto: fêmur grosso e tíbia com espinhos
            y=s*.62; implicito(lambda X,Y,Z:cone(X,(Y-y)*1.35,Z,(-.55,0,-.30),(1.35,0,1.22),.30,.10)+.02*np.sin((X*.78+Z*.62)*18)*np.clip(.3-np.abs(X*.62-Z*.78-.0),0,1),(-1.1,y-.4,-.8),(1.7,y+.4,1.6),.026,qu,1)
            bola(.13,(1.36,y,1.22),es,sub=4); tubo([(1.38,y,1.20),(1.75,y,-.1),(2.05,y*1.02,-1.42)],.07,q2,6,[1.1,.9,.8]); tubo([(2.05,y,-1.42),(2.35,y,-1.54),(2.62,y,-1.50)],.05,q2,5)
            for k in range(8): z=.8-k*.27; x=1.38+(1.2-z)*.257; tubo([(x+.04,y,z),(x+.20,y,z+.06)],.022,es,3,[1,.2])
    with grupo(G,'abdome'):
        for k in range(8): r=.52-.045*k*(k/7)**.5; bola(1,(-.25+k*.36,0,-.02+.012*k),q2 if k%2 else qu,(.24,r,r*1.04),.02,sub=4,semente=k); bola(.035,(-.25+k*.36,-r*.95,-.14),es,sub=2)
        bola(.18,(2.66,0,.06),q2,(1.3,.9,.8),sub=3)
    with grupo(G,'asas'):
        for s in(-1,1): implicito(lambda X,Y,Z:np.minimum(.035-np.abs(Y-s*(.50-.05*(X-1)*.4)+.10*(Z-.42)*s),1-((X-1.15)/2.15)**2-((Z-.40-.03*X)/.36)**2),(-1.2,-.9,-.2),(3.5,.9,1.0),.026,as_,1)
        for k in range(7): z=.16+k*.085; tubo([(-.75+.03*abs(k-3)*4,-.60,z),(1.2,-.56,z+.03),(3.0-.12*abs(k-3),-.47,z+.10)],.014,es,2)
    estudio((-1.6,-15,2.6),(-.4,0,0),60); luz((-1,-7,1),(-.4,0,0),220,(1,.95,.88),4); rende('gafanhoto',1420,640,pecas=G)
elif q=='grupos':
    # lagostim e lacraia vistos de cima (o plano da tela é o dorso)
    cr=T('cr','#a83a20','#f49a68',3,rel=.5,verniz=.7); c2=T('c2','#c85a30','#ffc08c',4,verniz=.7); ol=T('ol','#101014','#3a3a44',4,verniz=1); la=T('la','#7a3f1c','#e09a50',3,verniz=.8); l2=T('l2','#c8902c','#ffdc88',4,verniz=.6); an=T('an','#b04a28','#ffb088',4)
    with grupo(G,'lagostim'):
        x0=-2.0
        implicito(lambda X,Y,Z:funde(elip(X,Y,Z,(x0,0,.55),(.58,.42,1.05)),cone(X,Y,Z,(x0,0,1.3),(x0,-.05,1.85),.20,.03),.12)-.035*(np.abs(Z-.35+.35*((X-x0)/.5)**2)<.03)+.02*ruido3(X,Y,Z,2.4,3),(x0-.8,-.7,-.7),(x0+.8,.7,2.1),.028,cr,2)
        for k in range(6): r=.50-.035*k; bola(1,(x0,.05,-.50-k*.30),cr if k%2 else c2,(r,.30,.23),.03,sub=4,semente=k); [tubo([(x0+s*r*.85,.05,-.50-k*.30),(x0+s*(r+.10),.0,-.62-k*.30)],.07,c2,4,[1,.3]) for s in(-1,1)]
        for a in(-1.05,-.55,.55,1.05,0): o=bola(1,(x0+math.sin(a)*.50,.09 if a else .02,-2.26-math.cos(a)*.42),c2 if abs(a)>.1 else cr,(.21,.06,.42),.03,sub=4); o.rotation_euler=(0,-a,0)
        for s in(-1,1):
            bola(.09,(x0+s*.24,-.24,1.42),ol,sub=3)
            tubo(curva([(x0+s*.16,-.1,1.55),(x0+s*.55,-.1,2.3),(x0+s*1.15,-.05,2.9),(x0+s*1.45,0,1.9),(x0+s*1.55,0,.4)],9),.032,an,4,[1-.6*i/36 for i in range(37)]); tubo(curva([(x0+s*.08,-.1,1.65),(x0+s*.18,-.12,2.15),(x0+s*.40,-.1,2.55)],6),.024,an,3)
            tubo([(x0+s*.45,0,.95),(x0+s*.95,-.05,1.15),(x0+s*1.02,-.08,1.62)],.12,cr,6,[.8,1,1.1]); implicito(lambda X,Y,Z:np.minimum(funde(elip(X,Y,Z,(x0+s*1.02,-.1,1.98),(.25,.16,.42)),np.maximum(cone(X,Y,Z,(x0+s*.94,-.1,2.2),(x0+s*.90,-.1,2.78),.12,.03),cone(X,Y,Z,(x0+s*1.14,-.1,2.2),(x0+s*1.10,-.1,2.80),.15,.03)),.06),9)+.02*ruido3(X,Y,Z,3,5),(x0+s*1.02-.5,-.4,1.4),(x0+s*1.02+.5,.3,3.0),.024,cr,1)
            for k in range(4): z=.75-k*.26; tubo(curva([(x0+s*.45,.1,z),(x0+s*.95,.0,z+.18-k*.10),(x0+s*1.30,.05,z-.05-k*.16),(x0+s*1.50,.1,z-.32-k*.18)],5),.060,c2,5,[1.1-.7*i/15 for i in range(16)])
    with grupo(G,'lacraia'):
        P=curva([(1.35,0,2.35),(1.75,0,1.4),(2.55,0,.7),(2.85,0,-.2),(2.35,0,-1.1),(1.75,0,-1.9),(1.85,0,-2.7)],30); S=[P[0]]
        for p in P[1:]:
            if (p-S[-1]).length>.265: S.append(p)
        n=len(S)
        for i,p in enumerate(S):
            t=(S[min(i+1,n-1)]-S[max(i-1,0)]).normalized(); a=math.atan2(t.x,t.z); r=.30*(1 if i else 1.05)*(1-.25*max(0,(i-n+5)/5)); o=bola(1,p,la if i%2 else l2 if i==0 else la,(r,.17,.165),.03,sub=4,semente=i); o.rotation_euler=(0,a,0); u=Vector((t.z,0,-t.x)); bola(.045,p+Vector((0,-.16,0)),l2,(1,.4,1),sub=2)
            if 0<i<n-1:
                for s in(-1,1): f=.12*math.sin(i*1.1+s); tubo([p+u*s*r*.9,p+u*s*(r+.28)+t*(-.10+f),p+u*s*(r+.55)+t*(.12+f)],.038,l2,4,[1.2,.9,.25])
        t=(S[1]-S[0]).normalized(); u=Vector((t.z,0,-t.x))
        for s in(-1,1): tubo(curva([S[0]+u*s*.12-t*.1,S[0]+u*s*.45-t*.45,S[0]+u*s*.75-t*.55,S[0]+u*s*1.05-t*.42],6),.036,l2,4,[1-.6*i/18 for i in range(19)]); tubo([S[-1]+u*s*.1,S[-1]+u*s*.22+t*.35,S[-1]+u*s*.18+t*.7],.05,l2,4,[1,.8,.2]); tubo([S[0]+u*s*.25,S[0]+u*s*.32-t*.22,S[0]+u*s*.10-t*.34],.055,cr,4,[1.1,.9,.2])
    estudio((.6,-15,1.4),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.95,.88),4); rende('lagostim-lacraia',1080,1000,pecas=G)
elif q=='metamorfose':
    ra=T('ra','#6a4a2c','#c89a68',3,rel=.8,verniz=.1); fo=T('fo','#3f6a24','#a8cc68',3,rel=.5,veio=('#2c4a18',5,.03)); lv=T('lv','#7a9a30','#dcec90',4); l2=T('l2','#1c1a18','#4a4238',4); l3=T('l3','#d89a1c','#ffe080',4); pu=T('pu','#4f8a50','#b8e0a0',3,verniz=.8,rug=.25); ou=T('ou','#c8901c','#ffe89a',4,rug=.15,verniz=1); az=T('az','#c85a14','#ffb050',2.4,rel=.3); a2=T('a2','#241812','#5a4030',4); br=T('br','#e8e0d0','#ffffff',4); cp=T('cp','#2a1e18','#6a5444',5)
    tubo(curva([(-4.6,.3,1.55),(-2.5,.25,1.72),(0,.3,1.60),(2.4,.3,1.75),(4.7,.3,1.60)],8),.13,ra,8,[1+.14*math.sin(i*1.3) for i in range(33)])
    def folha(c,L,W,ang): 
        o=implicito(lambda X,Y,Z:np.minimum(.035-np.abs(Y-.10*np.abs(Z/W)**1.2-.04*np.sin(X*4)),(1-((np.abs(Z)/(W*np.clip(1-np.abs(X/L)**1.7,.001,1)))))*W*.7),(-L,-.3,-W),(L,.4,W),.03,fo,1); o.location=c; o.rotation_euler=(0,ang,0); return o
    with grupo(G,'lagarta'):
        folha((-3.3,.35,.42),1.25,.55,.12); tubo([(-2.5,.3,1.66),(-2.35,.33,1.1),(-2.2,.35,.38)],.045,ra,4)
        for k in range(11): x=-4.25+k*.185; z=.62+.12*math.sin(k*.9)+.02; r=.215*(1-.05*abs(k-5)); bola(1,(x,-.02,z),lv if k<10 else l2,(.135,r,r),.02,sub=4,semente=k); (tubo([(x+math.cos(0)*.0,-.02+math.sin(a)*r*1.02,z+math.cos(a)*r*1.02) for a in[-2.4+.3*i for i in range(11)]],.026,l2,3),bola(.032,(x+.05,-.02-r*.85,z+r*.45),l3,sub=2)) if 0<k<10 else None
        for k in(2,3,7,8,9): x=-4.25+k*.185; tubo([(x,-.10,.48+.12*math.sin(k*.9)),(x,-.12,.36+.10*math.sin(k*.9))],.055,l2,4,[1,.6])
    with grupo(G,'pupa'):
        tubo([(-.75,.25,1.5),(-.75,.15,1.38),(-.75,.10,1.22)],.045,a2,4)
        implicito(lambda X,Y,Z:funde(funde(elip(X,Y,Z,(-.75,.05,.45),(.44,.42,.62)),elip(X,Y,Z,(-.75,.05,-.10),(.40,.38,.62)),.2),cone(X,Y,Z,(-.75,.08,.9),(-.75,.1,1.25),.22,.05),.2)-.025*(np.abs(np.sin((Z-.2)*9.5))<.12)*(Z>.35)+.01*ruido3(X,Y,Z,2,4),(-1.4,-.6,-.9),(-.1,.7,1.4),.024,pu,2)
        for a in np.linspace(-1.35,1.35,11): bola(.040,(-.75+math.sin(a)*.45,.05-math.cos(a)*.43,.52),ou,sub=3)
        for x,z in((-.98,-.42),(-.52,-.42),(-.75,-.62)): bola(.036,(x,-.26,z),ou,sub=3)
        for s in(-1,1): tubo(curva([(-.75+s*.05,-.34,-.45),(-.75+s*.25,-.36,-.10),(-.75+s*.32,-.32,.28)],5),.020,ou,3)
    with grupo(G,'adulto'):
        cx=2.75; cz=-.22
        # asas pelo contorno: a da frente em leque, a de trás redonda e recortada
        def asa(s,C,y,base,celula,raios):
            P=curva([(cx+s*x,0,cz+z) for x,z in C]+[(cx+s*C[0][0],0,cz+C[0][1])],5)[:-1]; f=contorno([(p.x,p.z) for p in P]); xs=[p.x for p in P]; zs=[p.z for p in P]; prof=lambda X:y+.09*np.abs(X-cx); lo=(min(xs)-.1,y-.1,min(zs)-.1); hi=(max(xs)+.1,y+.35,max(zs)+.1)
            def campo(X,Y,Z): F=f(X[:,0,:],Z[:,0,:]); return np.repeat(F[:,None,:],X.shape[1],1)
            implicito(lambda X,Y,Z:np.minimum(.022-np.abs(Y-prof(X)),campo(X,Y,Z)*.7),lo,hi,.020,a2,1); implicito(lambda X,Y,Z:np.minimum(.036-np.abs(Y-prof(X)),(campo(X,Y,Z)-.12)*.7),lo,hi,.020,az,1)
            B=Vector((cx+s*base[0],0,cz+base[1])); K=Vector((cx+s*celula[0],0,cz+celula[1])); pt=lambda p:Vector((p.x,float(prof(p.x))-.04,p.z)); tubo([pt(B),pt(B.lerp(K,.5)+Vector((0,0,.06))),pt(K)],.026,a2,4); tubo([pt(B),pt(B.lerp(K,.5)-Vector((0,0,.06))),pt(K)],.026,a2,4)
            for (x,z) in raios: E=Vector((cx+s*x,0,cz+z)); tubo([pt(K.lerp(B,.25)),pt(K.lerp(E,.4)),pt(E)],.016,a2,3)
            n=len(P)
            for k in range(0,n,2):
                p=P[k]; a=P[k-1]; b=P[(k+1)%n]; t=(b-a).normalized(); q=Vector((-t.z,0,t.x)); q=q if f(np.array([[p.x+q.x*.06]]),np.array([[p.z+q.z*.06]])).item()>0 else -q; c=p+q*.062
                if abs(c.x-cx)>.55: bola(.026,(c.x,float(prof(c.x))-.03,c.z),br,(1,.5,1),sub=2)
        for s in(-1,1):
            asa(s,[(.08,.02),(.62,-.18),(1.12,-.30),(1.42,-.62),(1.36,-1.02),(1.02,-1.34),(.66,-1.30),(.34,-.92),(.12,-.36)],.10,(.10,-.08),(.62,-.42),[(1.28,-.55),(1.22,-.92),(.98,-1.18),(.70,-1.16),(.44,-.86)])
            asa(s,[(.06,.28),(.55,.78),(1.12,1.22),(1.62,1.42),(1.86,1.30),(1.80,.92),(1.66,.52),(1.56,.10),(1.22,-.14),(.66,-.06),(.12,.02)],.02,(.10,.16),(.86,.52),[(1.60,1.24),(1.66,.98),(1.56,.62),(1.42,.22),(1.06,.0)])
        implicito(lambda X,Y,Z:np.maximum(np.maximum(elip(X,Y,Z,(cx,-.02,cz+.10),(.16,.17,.34)),cone(X,Y,Z,(cx,0,cz-.2),(cx,.02,cz-1.02),.13,.06)-.012*(np.sin(Z*32)>.7)),elip(X,Y,Z,(cx,-.03,cz+.54),(.14,.14,.14))),(cx-.4,-.4,cz-1.2),(cx+.4,.4,cz+.8),.020,cp,2)
        for s in(-1,1): tubo(curva([(cx+s*.05,-.05,cz+.64),(cx+s*.20,-.08,cz+1.05),(cx+s*.42,-.05,cz+1.42)],6),.020,cp,3); bola(.045,(cx+s*.42,-.05,cz+1.43),cp,(1,1,1.6),sub=3); bola(.055,(cx+s*.11,-.11,cz+.57),l2,sub=3)
    estudio((.4,-16,1.2),(0,0,0),60); luz((0,-7,1),(0,0,0),230,(1,.95,.88),4); rende('metamorfose',1480,640,pecas=G)
elif q=='aranha':
    pe=T('pe','#5a3a24','#b88a5c',3,rel=.7,fino=26); p2=T('p2','#8a5a34','#e0b480',4,rel=.6); ab=T('ab','#6a4428','#d0a070',2.4,rel=.7,veio=('#3a2414',3,.05)); ol=T('ol','#08080c','#24242c',4,verniz=1,rug=.1); ql=T('ql','#3a1c14','#8a4a34',4,verniz=.9,rug=.2); pl=T('pl','#4a3020','#8a6444',4)
    cef=lambda X,Y,Z:funde(elip(X,Y,Z,(0,0,.55),(.68,.42,.72)),elip(X,Y,Z,(0,-.05,1.12),(.42,.38,.42)),.2)+.02*ruido3(X,Y,Z,2.4,3)
    implicito(cef,(-.9,-.7,-.4),(.9,.7,1.8),.028,pe,2)
    with grupo(G,'abdome'): implicito(lambda X,Y,Z:elip(X,Y,Z,(0,.05,-1.25),(.98,.80,1.22))+.03*ruido3(X,Y,Z,1.8,5),(-1.2,-1,-2.7),(1.2,1.1,.1),.03,ab,2); [tubo([(s*.12,.1,-2.36),(s*.17,.08,-2.55),(s*.14,.05,-2.70)],.09,p2,5,[1,.8,.4]) for s in(-1,1)]; [bola(.10,(s*.28,-.73+.05*k*k*.3,-.75-k*.38),p2,(1.6,.35,.9),.1,sub=3) for s in(-1,1) for k in range(4)]
    with grupo(G,'queliceras'):
        for s in(-1,1): bola(.20,(s*.17,-.12,1.55),ql,(.85,.9,1.5),.04,sub=4); tubo(curva([(s*.20,-.16,1.78),(s*.24,-.18,1.98),(s*.08,-.18,2.10)],5),.055,ol,5,[1.2-1.0*i/10 for i in range(11)])
    for (x,z,r) in((.10,1.33,.055),(-.10,1.33,.055),(.27,1.28,.048),(-.27,1.28,.048),(.13,1.16,.042),(-.13,1.16,.042),(.30,1.08,.045),(-.30,1.08,.045)): bola(r,(x,-.36+abs(x)*.25,z),ol,sub=3)
    def pata(P,rs,s,m1=pe,m2=p2):
        for i,(a,b) in enumerate(zip(P,P[1:])): a,b=Vector(a),Vector(b); tubo([a,a.lerp(b,.3),a.lerp(b,.75),b],1,m2 if i%2 else m1,6,[rs[i]*.85,rs[i]*1.1,(rs[i]+rs[i+1])/2,rs[i+1]*.9]); bola(rs[i+1]*1.08,b,m1,sub=3)
        for i,(a,b) in enumerate(zip(P,P[1:])):
            a,b=Vector(a),Vector(b); d=(b-a).normalized(); u=Vector((d.z,0,-d.x))
            for k in range(9): p=a.lerp(b,(k+.5)/9); r=rs[i]+(rs[i+1]-rs[i])*(k+.5)/9; w=1 if k%2 else -1; tubo([p+u*w*r*.8,p+u*w*(r+.09)+d*.05],.008,pl,2,[1,.3])
    with grupo(G,'patas'):
        for s in(-1,1):
            for (a,b,c,d,e) in(((.45,.95),(1.15,1.75),(1.55,2.55),(1.75,3.15),(1.72,3.5)),((.58,.72),(1.50,1.15),(2.45,1.60),(2.95,2.05),(3.15,2.30)),((.60,.42),(1.45,.12),(2.35,-.25),(2.90,-.75),(3.10,-1.05)),((.48,.12),(1.30,-.62),(1.95,-1.65),(2.20,-2.60),(2.15,-3.05))): pata([(s*x,y,z) for (x,z),y in zip((a,b,c,d,e),(0,-.55,-.35,.15,.35))],[.17,.15,.11,.075,.035],s)
    with grupo(G,'pedipalpos'):
        for s in(-1,1): pata([(s*.30,-.05,1.30),(s*.62,-.3,1.72),(s*.60,-.2,2.12),(s*.42,-.1,2.40)],[.105,.095,.08,.06],s)
    estudio((.4,-15,1.8),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.95,.88),4); rende('aranha',1040,1040,pecas=G)
elif q=='filo':
    # pulmão foliáceo: câmara no abdome com lâminas ocas, por onde passa hemolinfa azulada
    pa=T('pa','#6a4428','#d8a878',2.4,rel=.7,fino=26); te=T('te','#c87a5a','#f8ccb0',4); la=T('la','#c8889a','#fbdce4',4,sss=.5); he=T('he','#2f7fa8','#9adcf0',4); ar=T('ar','#d8e8f0','#ffffff',4); qu=T('qu','#3a2414','#7a5234',4)
    f=lambda X,Y,Z:np.minimum(np.minimum(1.75-np.abs(Z+.05)+.10*ruido3(X,Y,Z,.8,3),2.9-np.abs(X)+.06*ruido3(X,Y,Z,.9,5)),np.minimum(Y+.0,1.5-Y)); cam=lambda X,Y,Z:np.maximum(elip(X,Y,Z,(-.15,.1,.05),(2.05,1.05,1.12)),cone(X,Y,Z,(1.4,.0,-.55),(2.0,.0,-2.2),.42,.22))+.03*ruido3(X,Y,Z,1.6,7)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(f(X,Y,Z),-cam(X,Y,Z)),Z+1.42),(-3.1,-.1,-2.0),(3.1,1.6,2.0),.04,te,2)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(f(X,Y,Z)+.0,-cam(X,Y,Z)),-1.40-Z),(-3.1,-.1,-2.1),(3.1,1.6,-1.2),.04,pa,2)
    with grupo(G,'laminas'):
        n=11
        for k in range(n):
            z=.92-k*.172; h=(1-((z-.05)/1.12)**2)**.5; x0=-.15-2.02*h; x1=.95+.55*h-.35*(k/n); m=(lambda z,x0,x1:lambda X,Y,Z:np.minimum(np.minimum(.052-np.abs(Z-z-.035*np.sin(X*2.2+z*3))+.012*ruido3(X,Y,Z,2,4),np.minimum(X-x0,x1-X)*.6),np.minimum(Y+.12,.95-Y)))(z,x0,x1)
            implicito(m,(x0-.1,-.2,z-.2),(x1+.1,1.0,z+.2),.024,la,1); tubo([(x0+.12+(x1-x0-.3)*t,-.13,z+.035*math.sin((x0+.12+(x1-x0-.3)*t)*2.2+z*3)) for t in[i/14 for i in range(15)]],.026,he,4)
            for t in range(9): x=x0+.25+(x1-x0-.5)*t/8; bola(.030,(x,-.03,z-.082+.035*math.sin(x*2.2+z*3)),qu,(1,1,1.5),sub=2) if k<n-1 else None
    tubo(curva([(-2.72,-.06,1.35),(-2.5,-.08,.6),(-2.42,-.08,-.1),(-2.5,-.08,-.8),(-2.62,-.06,-1.25)],8),.16,he,8,[.8+.3*math.sin(math.pi*i/32) for i in range(33)])
    for k in range(7): z=.75-k*.25; tubo([(-2.44,-.10,z),(-2.2,-.14,z),(-1.95,-.13,z+.01)],.035,he,4)
    for k in range(46): x=-2.8+R.random()*5.6; (tubo([(x,.1+R.random()*1.1,-1.75),(x+R.uniform(-.05,.05),.0+R.random(),-2.05)],.014,qu,2,[1,.3]) if not 1.45<x<2.35 else None)
    estudio((1.4,-13,1.8),(0,0,0),60); luz((0,-6,0),(0,0,0),190,(1,.95,.9),3); rende('pulmao-foliaceo',1320,940,pecas=G)
elif q in('estrela','pes','larva'):
    pe=T('pe','#b84a24','#f8a868',2.6,rel=.7,fino=26); ei=T('ei','#d8b088','#fff0dc',4); en=T('en','#c89a6a','#f8dcb8',4); ag=T('ag','#1f7fa8','#8cdcf4',4,verniz=.9); am=T('am','#3a9fc0','#b8f0fc',4,verniz=.9); go=T('go','#d0902c','#ffe08c',4); di=T('di','#5a7a30','#bcd880',5); es=T('es','#c87a5a','#fbc8a8',4); ma=T('ma','#c04a5a','#ffb0b8',4); pp=T('pp','#d87a4a','#ffd0a8',4)
    br=[math.pi/2+k*2*math.pi/5 for k in range(5)]; D=lambda a:Vector((math.cos(a),0,math.sin(a)))
    if q=='estrela':
        def corpo(X,Y,Z):
            c=elip(X,Y,Z,(0,.12,0),(1.12,.62,1.12))
            for a in br: d=D(a); c=funde(c,cone(X,(Y-.12)*1.25,Z,(d.x*.5,0,d.z*.5),(d.x*2.95,0,d.z*2.95),.60,.17),.30)
            return c
        aberto=[0,1,4]
        def jan(X,Y,Z):
            w=elip(X,Y,Z,(0,-.4,0),(.95,.9,.95))
            for k in aberto: d=D(br[k]); w=np.maximum(w,cone(X,(Y+.35)*.55,Z,(d.x*.4,0,d.z*.4),(d.x*2.45,0,d.z*2.45),.42,.13))
            return w
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=corpo(X,Y,Z)+.025*ruido3(X,Y,Z,3,4)),.14-d),-np.where(Y<.15,jan(X,Y,Z),-9)),(-3.3,-.8,-3.1),(3.3,1.0,3.4),.036,pe,1)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=corpo(X,Y,Z)-.14),.05-d),-np.where(Y<.15,jan(X,Y,Z)+.03,-9)),(-3.3,-.8,-3.1),(3.3,1.0,3.4),.036,en,1)
        for k in range(5):
            for i in range(16):
                for s in(-1,0,1):
                    d=D(br[k]); n=Vector((-d.z,0,d.x)); t=.75+i*.145; h=.60-(t-.5)*.43/2.45; p=d*t+n*s*h*.55; y=.12-math.sqrt(max(.0,h*h-(s*h*.55)**2))/1.25-.02
                    if k in aberto and jan(*[np.array(c) for c in(p.x,y,p.z)])>-.10: continue
                    if (p.length<1.0): continue
                    bola(.050+.02*(s==0),(p.x,y,p.z),ei,(1,1.2,1),.1,sub=2)
                for s in(-1,1): d=D(br[k]); n=Vector((-d.z,0,d.x)); t=.75+i*.145; h=.60-(t-.5)*.43/2.45; p=d*t+n*s*(h+.0); tubo([(p.x,.15,p.z),(p.x+n.x*s*.10,.12,p.z+n.z*s*.10)],.032,ei,3,[1,.4])
        with grupo(G,'canais'):
            y=.22; tubo([(math.cos(a)*.62,y-.06,math.sin(a)*.62) for a in[6.283*i/40 for i in range(40)]],.085,ag,7,fecha=True)
            for k in aberto:
                d=D(br[k]); n=Vector((-d.z,0,d.x)); tubo([(d.x*t,y-.02,d.z*t) for t in(.62,1.2,1.8,2.45)],.075,ag,6,[1,.95,.8,.5])
                for i in range(12):
                    t=.85+i*.135; w=.24*(1-(t-.8)*.33)
                    for s in(-1,1): p=d*t+n*s*w; tubo([(d.x*t,y-.03,d.z*t),(p.x,y-.05,p.z)],.028,ag,3); bola(.078*(1-(t-.8)*.22),(p.x,y-.10,p.z),am,(1,1.2,1),.05,sub=3)
            a=br[0]+math.pi/5; p=D(a); tubo([p*.62+Vector((0,.12,0)),p*.80+Vector((0,-.10,0)),p*.92+Vector((0,-.42,0))],.075,ag,6); bola(.19,p*.95+Vector((0,-.44,0)),ei,(1,.45,1),.12,4,sub=4)
        with grupo(G,'orgaos'):
            bola(.46,(0,.02,0),es,(1,.55,1),.16,2.5,sub=5)
            d=D(br[0]); n=Vector((-d.z,0,d.x))
            for s in(-1,1):
                P=[d*(.40+i*.09)+n*s*(.17-.004*i)+Vector((0,-.02,0)) for i in range(20)]; tubo(P,.045,di,4)
                for i,p in enumerate(P[2:]): 
                    for w in(-1,1): bola(.060*(1-i*.025),p+n*w*.055+Vector((0,-.03,0)),di,(1,1,1),.2,3,sub=2,semente=i%6)
            for k in(1,4):
                d=D(br[k]); n=Vector((-d.z,0,d.x))
                for s in(-1,1):
                    for i in range(16): p=d*(.62+i*.050)+n*s*(.13+.05*math.sin(i*1.9))+Vector((0,-.10-.03*math.cos(i*2.3),0)); bola(.066*(1-i*.03),p,go,ondula=.1,sub=2,semente=i%5)
        estudio((.6,-13,2.2),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.95,.88),3.5); rende('estrela-canais',1100,1060,pecas=G)
    elif q=='pes':
        tl=lambda X,Y,Z:np.minimum(np.minimum(3.3-np.abs(X)+.05*ruido3(X,Y,Z,1,3),np.minimum(Y+.0,1.3-Y)),.34-np.abs(Z-.15)+.05*ruido3(X,Y,Z,1.2,5)); X0=(-2.2,0,2.2)
        implicito(lambda X,Y,Z:np.minimum(tl(X,Y,Z),-np.maximum(np.maximum(cone(X,Y,Z,(-2.2,.0,1),(-2.2,.0,-1),.24,.24),cone(X,Y,Z,(0,.0,1),(0,.0,-1),.24,.24)),cone(X,Y,Z,(2.2,.0,1),(2.2,.0,-1),.24,.24))),(-3.5,-.1,-.4),(3.5,1.4,.7),.04,en,2)
        for k in range(12): bola(R.uniform(.12,.18),(-3.0+k*.55,.0,.17+.06*(-1)**k),ei,(1.3,.5,.8),.1,sub=4,semente=k%6) if min(abs(-3.0+k*.55-x) for x in X0)>.42 else None
        tubo([(-3.4,.62,.92),(0,.62,.98),(3.4,.62,.92)],.20,ag,9)
        def oca(f,e,m,lo,hi): implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=f(X,Y,Z)),e-d),Y+.0),lo,hi,.024,m,2)
        F=[]
        for x,L,r,ra,nome in((-2.2,.62,.27,.62,'curto'),(0,1.55,.21,.44,'medio'),(2.2,2.35,.17,.31,'longo')):
            with grupo(G,nome):
                pe_=lambda X,Y,Z,x=x,L=L,r=r,ra=ra:funde(funde(elip(X,Y,Z,(x,0,1.02+ra*.75),(ra,ra,ra*1.05)),cone(X,Y,Z,(x,0,1.0),(x,0,-L),.20,r),.14),np.minimum(elip(X,Y,Z,(x,0,-L-.02),(r*1.9,r*1.9,.24)),9),.10)
                oca(pe_,.085,am if False else pp,(x-1,-.1,-L-.5),(x+1,1,2.6)); implicito(lambda X,Y,Z:np.minimum(np.minimum(pe_(X,Y,Z)-.10,Y-.03),Z+L-.02),(x-1,-.1,-L-.4),(x+1,1,2.6),.03,ag,2)
                tubo([(x+.0,.62,.95),(x,.45,.98),(x,.22,1.0)],.09,ag,6)
                for i in range(7): a=math.pi*(i+.5)/7; tubo([(x-math.cos(a)*(ra-.02),-.03,1.02+ra*.75+math.sin(a)*(ra-.02)*1.05),(x-math.cos(a)*(ra+.035),-.05,1.02+ra*.75+math.sin(a)*(ra+.035)*1.05)],.06,ma,4)
                for i in range(int(L/.13)): bola(.028,(x+(r*.9)*(1 if i%2 else -1),-.03,-.30-i*.13),ma,sub=2) if L>.6 else None
        implicito(lambda X,Y,Z:np.minimum(np.minimum(-2.66-Z+.10*ruido3(X,Y,Z,1.0,8)+.05*np.sin(X*2),Z+3.4+.1*ruido3(X,Y,Z,1.2,9)),np.minimum(3.4-np.abs(X),np.minimum(Y+.3,1.4-Y))),(-3.5,-.4,-3.6),(3.5,1.5,-2.3),.045,T('ro','#4f5a5a','#a8b4ac',2.5,rel=.8,sss=.05,verniz=.15),1)
        estudio((1.0,-14,1.8),(0,0,0),60); luz((0,-6,1),(0,0,0),200,(1,.95,.9),3); rende('pe-ambulacrario',1160,1060,pecas=G)
    else:
        # larva bilateral (bipinária) ao lado do adulto de cinco braços
        co=T('co','#a8b8e0','#f0f4ff',3,sss=.6,rel=.15); ci=T('ci','#c8609a','#ffc0dc',4); it=T('it','#d8a02c','#ffe898',4)
        with grupo(G,'larva'):
            x=-2.1; f=lambda X,Y,Z:funde(elip(X,Y,Z,(x,.1,.55),(.78,.62,.95)),elip(X,Y,Z,(x,.1,-.75),(.98,.66,.95)),.35)+.02*ruido3(X,Y,Z,1.2,3)
            implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=f(X,Y,Z)),.16-d),np.maximum(Y+.05,-9)),(-3.3,-.9,-2),(-1.0,1,1.8),.03,co,2)
            tubo(curva([(x,-.05,.50),(x,-.10,.10),(x,-.08,-.30)],6),.16,it,7); bola(.42,(x,.0,-.72),it,(1,.8,.95),.06,sub=5); tubo(curva([(x,-.05,-1.05),(x,-.12,-1.30),(x,-.10,-1.55)],5),.13,it,6,[1.1-.4*i/10 for i in range(11)])
            for s in(-1,1): bola(.20,(x+s*.52,.02,-.35),am,(.6,.7,1.5),.05,sub=4)
            C=[(0,1.42),(.55,1.05),(.62,.62),(.38,.38),(.70,.05),(1.02,-.45),(.92,-1.0),(.62,-1.32),(.32,-1.58)]
            for s in(-1,1):
                P=curva([(x+s*a,-.14,z) for a,z in C],8); tubo(P,.055,ci,5)
                for p in P[::1]: o=(p-Vector((x,-.14,-.2))).normalized(); tubo([p,p+o*.13+Vector((0,-.10,0))],.011,ci,2,[1,.4])
                for (a,z,l) in((.95,-.45,.75),(.60,.75,.55)): tubo(curva([(x+s*a,-.05,z),(x+s*(a+l*.55),-.10,z+.12),(x+s*(a+l),-.08,z+.38)],6),.10,co,6,[1.1-.6*i/12 for i in range(13)]); tubo(curva([(x+s*a,-.16,z),(x+s*(a+l*.55),-.21,z+.12),(x+s*(a+l),-.14,z+.38)],6),.035,ci,4)
        with grupo(G,'adulto'):
            cx=1.75; e=.78
            def corpo(X,Y,Z):
                X=(X-cx)/e; Y=Y/e; Z=Z/e; c=elip(X,Y,Z,(0,.12,0),(1.0,.5,1.0))
                for a in br: d=D(a); c=funde(c,cone(X,(Y-.12)*1.25,Z,(d.x*.5,0,d.z*.5),(d.x*2.75,0,d.z*2.75),.55,.16),.30)
                return c*e
            implicito(lambda X,Y,Z:corpo(X,Y,Z)+.02*ruido3(X,Y,Z,3,4),(-.9,-.6,-2.4),(4.3,.9,2.7),.034,pe,1)
            for k in range(5):
                d=D(br[k]); n=Vector((-d.z,0,d.x))
                for i in range(18):
                    for s in(-1,0,1): t=.35+i*.135; h=.55-(t-.5)*.39/2.25; h=min(h,.55); p=d*t+n*s*h*.55; y=.12-math.sqrt(h*h-(s*h*.55)**2)/1.25-.03; y=min(y,-.36+.55*t) if t<.8 else y; bola(.050,(cx+p.x*e,y*e,p.z*e),ei,(1,1.2,1),.1,sub=2)
                    for s in(-1,1): t=.75+i*.115; h=.55-(t-.5)*.39/2.25; p=d*t+n*s*h; tubo([(cx+p.x*e,.12,p.z*e),(cx+(p.x+n.x*s*.13)*e,.10,(p.z+n.z*s*.13)*e)],.026,ei,3,[1,.4])
            p=D(br[0]+math.pi/5)*.55; bola(.13,(cx+p.x*e,-.36,p.z*e),ei,(1,.5,1),.15,4,sub=4)
        estudio((.4,-14,1.6),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.95,.88),4); rende('larva-estrela',1320,840,pecas=G)
