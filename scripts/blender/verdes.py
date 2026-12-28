from kit import *; import sys, numpy as np; from animais_util import *
# Fungos, algas, samambaia, musgo, pinha, flor, fruto e hormônios
q=sys.argv[-1]; R=random.Random(4); limpa(); G={}; V=Vector
te=lambda:T('te','#3f2c1c','#8a6644',3,rel=.95,sss=.05,verniz=.05,fino=22)
def folha(C,y=0,esp=.03,m=None,onda=.05,nerv=None,dobra=.0,e=.024):
    """Lâmina de folha ou pétala: contorno em (x,z), com a superfície ondulada em y."""
    P=[(p.x,p.z) for p in curva([(a,0,b) for a,b in C+[C[0]]],5)[:-1]]; g=contorno(P); xs=[p[0] for p in P]; zs=[p[1] for p in P]; cx=sum(xs)/len(xs); cz=sum(zs)/len(zs)
    sup=lambda X,Z:y+onda*np.sin(X*3.1+cz*2)*np.cos(Z*2.7+cx)+dobra*((X-cx)**2+(Z-cz)**2)
    implicito(lambda X,Y,Z:np.minimum(esp-np.abs(Y-sup(X,Z)),g(X[:,0,:],Z[:,0,:])[:,None,:].repeat(X.shape[1],1)*.6),(min(xs)-.1,y-.35,min(zs)-.1),(max(xs)+.1,y+.6,max(zs)+.1),e,m,1); s=lambda x,z:V((x,float(sup(np.array(x),np.array(z)))-esp*.9,z))
    if nerv:
        for a,b,r in nerv[1]: tubo([s(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for t in(0,.25,.5,.75,1)],r,nerv[0],3,[1,.95,.85,.7,.4])
    return s
def bloco(m,z,h,L,fundo=1.5,sem=3): implicito(lambda X,Y,Z:np.minimum(np.minimum(L-np.abs(X)+.14*ruido3(X,Y,Z,.9,sem),np.minimum(Y+.55,fundo-Y)),np.minimum(z+.10*ruido3(X,Y,Z,1.1,sem+1)-Z,Z-z+h+.16*ruido3(X,Y,Z,.9,sem+2))),(-L-.2,-.7,z-h-.3),(L+.2,fundo+.1,z+.3),.05,m,1)
def hifa(a,ang,n,r,m,prob=.35,passo=.17,lim=lambda p:True):
    P=[V(a)]; g=ang
    for k in range(n):
        g+=R.uniform(-.35,.35); p=P[-1]+V((math.cos(g)*passo,R.uniform(-.03,.03),math.sin(g)*passo))
        if not lim(p): break
        P.append(p)
        if R.random()<prob and n-k>3: hifa(p,g+R.choice((-1,1))*R.uniform(.5,1.0),(n-k)//2+1,r*.75,m,prob*.7,passo,lim)
    if len(P)>2: tubo(P,r,m,3,[1-.55*i/(len(P)-1) for i in range(len(P))])
if q=='cogumelo':
    ch=T('ch','#a81c14','#f4643c',2.4,rel=.35,verniz=.95,rug=.22); ve=T('ve','#d8c8a8','#fffaf0',5,rel=.7); ca=T('ca','#d8ccb8','#fffdf6',3,rel=.4); la=T('la','#c89878','#f4d4b8',4); hi=T('hi','#d8c8b0','#fffbf0',4,sss=.5); es=T('es','#c8a060','#ffe8b8',5)
    def cog(cx,cz,e,corte):
        S=lambda X,Y,Z:((X-cx)/e,Y/e,(Z-cz)/e); jan=lambda X,Y,Z:np.maximum(Y+.02,-.12-X) if corte else 9+0*X
        def chap(X,Y,Z): X,Y,Z=S(X,Y,Z); r=np.hypot(X,Y); return X,Y,Z,r,np.minimum(elip(X,Y,Z,(0,0,1.15),(2.0,2.0,1.12)),Z-1.10-.05*r*r*.5)
        lo=(cx-2.1*e,-2.1*e,cz-1.9*e); hi_=(cx+2.1*e,2.1*e,cz+2.4*e); p=.036*max(e,.7)
        implicito(lambda x,y,z:np.minimum(np.minimum((k:=(c:=chap(x,y,z))[4]),.10-k)*1.0,np.minimum(jan(*c[:3]),c[2]-1.16-.02*c[3]**2))*e,lo,hi_,p,ch,1)
        implicito(lambda x,y,z:np.minimum(np.minimum((k:=(c:=chap(x,y,z))[4]-.10),c[2]-1.32-.10*np.cos(c[3]*1.2)),jan(*c[:3]))*e,lo,hi_,p,ca,1)
        for k in range(64):
            a=6.283*k/64; d=V((math.cos(a),math.sin(a),0)); n=V((-d.y,d.x,0))
            if corte and d.y<-.02 and d.x>-.1: continue
            Q=[(.30,1.44),(.30,1.20),(.6,1.13),(1.2,1.14),(1.70,1.22),(1.86,1.30),(1.70,1.42),(1.0,1.50)]; me=bpy.data.meshes.new('l'); vs=[(d*r*e)+V((cx,0,cz+z*e)) for r,z in Q]; me.from_pydata([v+n*.012*e for v in vs]+[v-n*.012*e for v in vs],[],[tuple(range(8)),tuple(range(15,7,-1))]+[(i,(i+1)%8,(i+1)%8+8,i+8) for i in range(8)]); o=bpy.data.objects.new('l',me); bpy.context.scene.collection.objects.link(o); me.materials.append(la)
        implicito(lambda x,y,z:(lambda X,Y,Z:np.minimum(funde(np.minimum(cone(X,Y,Z,(0,0,1.60),(0,0,-1.3),.29,.36),9),elip(X,Y,Z,(0,0,-1.35),(.56,.56,.42)),.25)+.025*ruido3(X,Y,Z,3,4),jan(X,Y,Z) if corte else 9))(*S(x,y,z))*e,lo,hi_,p,ca,1)
        if corte: implicito(lambda X,Y,Z:np.minimum(elip(X,Y,Z,(cx+.05,.05,cz+1.44),(.55,.45,.48)),np.maximum(Y+.03,-.13-X)),(cx-.6,-.5,cz+.9),(cx+.7,.6,cz+1.9),.03,ca,1)
        tubo([(cx+math.cos(a)*.44*e,math.sin(a)*.44*e,cz+(.62+.05*math.sin(a*5))*e) for a in[6.283*k/30 for k in range(30)] if not(corte and math.sin(a)<0 and math.cos(a)>-.2)],.085*e,ve,5)
        for k in range(3): tubo([(cx+math.cos(a)*(.56-.05*k)*e,math.sin(a)*(.56-.05*k)*e,cz+(-1.22+.13*k)*e) for a in[6.283*j/24 for j in range(24)] if not(corte and math.sin(a)<0 and math.cos(a)>-.2)],.05*e,ve,4)
        for v in esfera_pts(110,1):
            if v.z<.10 or (corte and v.y<.05 and v.x>-.18): continue
            bola(R.uniform(.06,.14)*e*(.6+.6*v.z),(cx+v.x*1.98*e,v.y*1.98*e,cz+(1.15+v.z*1.11)*e),ve,(1,1,.7),.25,3,sub=2,semente=R.randrange(9))
    cog(0,.2,1,True); cog(2.15,-.72,.42,False)
    bloco(te(),-1.18,1.5,3.1)
    with grupo(G,'micelio'):
        for k in range(13): hifa((R.uniform(-.5,.5) if k<9 else 2.15+R.uniform(-.2,.2),-.62,-1.28),-math.pi/2+R.uniform(-1.3,1.3),17,.028,hi,.42,.17,lambda p:p.z>-2.55 and abs(p.x)<3.0 and p.z<-1.2)
    with grupo(G,'esporos'):
        for k in range(46): x=R.uniform(.45,1.8); bola(R.uniform(.022,.036),(x+R.uniform(0,.9)*(k%3==0),R.uniform(-.5,.2),R.uniform(-.85,1.05)),es,(1,1,1.3),sub=2)
    estudio((1.4,-14,-2.2),(0,0,-.1),60); luz((1,-7,-3),(0,0,0),220,(1,.95,.88),3.5); rende('cogumelo-corte',1080,1060,pecas=G)
elif q=='basidio':
    ce=[T('c0','#c88a4a','#ffdca8',3,sss=.5),T('c1','#d8a060','#ffe8c0',3,sss=.5)]; nu=T('nu','#5a3a8a','#b89ae0',5); es=T('es','#8a4a1c','#e0a05c',4,rel=.6); hi=T('hi','#c8b89a','#fff8e8',4,sss=.4); pa=T('pa','#e0d0b8','#fffaf0',4)
    for j in range(5):
        for k in range(16): x=-3.6+k*.48+.2*(j%2); tubo([(x-.4,.3+.12*(k%3),-1.75-j*.20),(x,.25,-1.72-j*.20+R.uniform(-.06,.06)),(x+.4,.3,-1.75-j*.20)],.11,hi,5)
    with grupo(G,'basidios'):
        for i,(x,H,L) in enumerate(((-2.7,1.7,.36),(-1.15,2.25,.42),(.55,2.35,.44),(2.2,1.95,.38))):
            f=lambda X,Y,Z:funde(cone(X,Y,Z,(x,.1,-1.6),(x,.1,-1.6+H*.55),.17,L*.80),elip(X,Y,Z,(x,.1,-1.6+H*.80),(L,L,H*.27)),.18); implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=f(X,Y,Z)),.075-k),np.maximum(Y+.02,-9)),(x-.7,-.1,-1.95),(x+.7,.8,-1.4+H*1.1),.026,ce[i%2],2)
            topo=-1.6+H*1.05
            if i in(1,2):
                for s,dy in((-.27,-.05),(-.10,.22),(.10,-.16),(.27,.10)): tubo(curva([(x+s*.8,.1+dy,topo-.05),(x+s*1.1,.1+dy,topo+.18),(x+s*1.45,.1+dy,topo+.36)],4),.045,ce[i%2],4,[1.3-.09*k for k in range(9)]); bola(.17,(x+s*1.62,.08+dy,topo+.55),es,(.85,.85,1.2),.05,sub=4,semente=i)
            for dx,z in (((0,.80),) if i==0 else ((-.16,.72),(.14,.95),(-.06,.52),(.13,.70)) if i==3 else ((0,.45),)): bola(.13,(x+dx,-.02,-1.6+H*z),nu,ondula=.05,sub=4)
    with grupo(G,'soltos'):
        for x,z in((-.35,1.95),(1.55,1.75),(1.2,2.25),(-2.0,1.85),(2.7,1.55)): bola(.17,(x,-.05,z),es,(.85,.85,1.2),.05,sub=4)
    for i,x in enumerate((-3.4,-1.95,-.32,1.38,3.05)): implicito(lambda X,Y,Z:cone(X,Y,Z,(x,.28,-1.6),(x,.28,-.35-.2*(i%2)),.20,.27)+.01*ruido3(X,Y,Z,2,4),(x-.4,-.1,-1.9),(x+.4,.7,.1),.03,pa,1)
    estudio((.6,-13,1.4),(0,0,0),60); luz((0,-6,1),(0,0,0),190,(1,.95,.88),3); rende('basidio',1240,900,pecas=G)
elif q=='micorriza':
    ep=[T('e0','#a86a3a','#e8b884',3),T('e1','#b87a44','#f0c894',3)]; cx_=[T('c0','#c8a070','#fbe8c8',3,sss=.4),T('c1','#d0ac7c','#fff0d6',3,sss=.4)]; xi=T('xi','#a8344a','#f08a94',4); fl=T('fl','#3f6fa8','#a8ccf0',4); hi=T('hi','#c8901c','#ffe48c',4,verniz=.7); nu=T('nu','#6a4a8a','#c0a4e0',5); so=te(); gr=T('gr','#6a5a4c','#c0b09c',3,rel=.8,sss=.1)
    for j in range(-6,7):
        z=j*.27; w=.62 if abs(j)<6 else .40
        for i in range(12):
            x=-3.2+i*w+(j%2)*.3
            if x>3.2 or abs(j)<2: continue
            m=(ep if abs(j)==6 else cx_)[(i+j)%2]; caixa(w*.93,.6,.25,(x,.32,z),m,.55,.06,(i*3+j)%9,3)
            if abs(j)<6 and (i*7+j*3)%5==0: bola(.055,(x+.1,-.02,z),nu,(1.2,.6,1),sub=2)
    for z,m,r in((.26,xi,.10),(0,xi,.13),(-.26,fl,.09)): tubo([(-3.5,.1,z),(0,.08,z),(3.5,.1,z)],r,m,7); [tubo([(x,.10-r*1.0,z+r*.9),(x,.07-r*1.05,z),(x,.10-r*1.0,z-r*.9)],.016,cx_[0],2) for x in np.arange(-3.4,3.45,.16)] if m is xi else None
    with grupo(G,'hifas'):
        for s in(-1,1):
            for k in range(26): x=-3.4+k*.27; tubo(curva([(x-.3,.05+.08*math.sin(k),s*(1.80+.05*math.sin(k*2))),(x,-.06,s*(1.84+.05*math.sin(k*1.3))),(x+.35,.05,s*(1.78+.05*math.cos(k)))],3),.050,hi,4)
            for k in range(11):   # entram entre as células do córtex
                x=-3.05+k*.60; z=1.72
                P=[(x,-.05,s*z)]
                for j in range(R.randrange(3,5)): z-=.27; x+=(-1)**j*.30; P+=[(P[-1][0],-.07,s*(z+.135)),(x,-.07,s*(z+.135))]
                tubo(P,.034,hi,3)
            for k in range(15): hifa((-3.2+k*.46,-.05,s*1.85),s*math.pi/2+R.uniform(-.6,.6),12,.032,hi,.40,.17,lambda p:abs(p.z)<3.15)
    for k in range(60):
        s=R.choice((-1,1)); x=R.uniform(-3.7,3.7); z=R.uniform(2.15,3.2); bola(R.uniform(.07,.22),(x,R.uniform(.2,.8),s*z),gr if k%3 else so,(1,.9,.8),.25,2,sub=3,semente=k%7)
    estudio((.8,-15,1.6),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.95,.88),4); rende('micorriza',1240,1000,pecas=G)
elif q=='fito':
    vi=T('vi','#8ab0c4','#eefaff',3,sss=.3,rel=.15,rug=.14,verniz=1); v2=T('v2','#a8c8d8','#ffffff',3,sss=.3,rel=.1,rug=.14,verniz=1); cl=T('cl','#a8741c','#f4d068',4,verniz=.8); nu=T('nu','#5a3a8a','#b89ae0',5); pl=T('pl','#a8481f','#f8b070',2.4,rel=.5,veio=('#5a2410',3.2,.05)); fl=T('fl','#c8a878','#fff4dc',4); ve=T('ve','#4f8a3a','#c0e498',4)
    def valva(cx,cz,r,nome,dz,fundo):
        """Diatomácea cêntrica: caixa de sílica em duas tampas, aberta como uma placa de Petri."""
        with grupo(G,nome):
            def f(X,Y,Z):
                X=X-cx; Z=(Z-cz)/.42; rr=np.hypot(X,Y-.5); a=np.arctan2(Y-.5,X); n=np.clip(np.round(rr/.155),1,99); k=np.round(n*5.2); s=2*math.pi/k; ac=np.round(a/s)*s; fur=np.hypot(rr-n*.155,rr*np.sin(a-ac))-.050; Zr=(Z*.42); t=np.minimum(.05-np.abs(Zr-fundo*.0),r-rr); t=np.minimum(t,np.where(rr<r-.14,fur,9)); aba=np.minimum(.055-np.abs(rr-r+.05),np.minimum(-fundo*Zr+.05,fundo*Zr+.42)); return np.maximum(t,aba)
            implicito(f,(cx-r-.1,.5-r-.1,cz-.55),(cx+r+.1,.5+r+.1,cz+.55),.026,vi if fundo>0 else v2,1)
    valva(-1.75,.95,1.45,'tampa',0,1); valva(-1.75,-.95,1.36,'caixa',0,-1)
    with grupo(G,'dentro'):
        bola(.27,(-1.75,.35,-.02),nu,ondula=.05,sub=4)
        for k in range(15): a=k*2.4; r=.38+.80*(k/15)**.5; o=bola(.20,(-1.75+math.cos(a)*r,.45+math.sin(a)*r*.9,-.05+.26*math.sin(k*1.9)),cl,(1.25,1,.45),.12,sub=4,semente=k%6)
    with grupo(G,'dino'):
        cx=1.95; f=lambda X,Y,Z:np.maximum(funde(funde(elip(X,Y,Z,(cx,.3,.45),(1.02,.85,.72)),cone(X,Y,Z,(cx,.3,.9),(cx+.05,.3,2.35),.42,.07),.35),cone(X,Y,Z,(cx,.3,.4),(cx,.3,.5),.1,.1),.1),funde(elip(X,Y,Z,(cx,.3,-.35),(.98,.80,.70)),np.maximum(cone(X,Y,Z,(cx-.45,.3,-.6),(cx-.95,.3,-1.75),.36,.06),cone(X,Y,Z,(cx+.42,.3,-.6),(cx+.80,.3,-1.62),.34,.06)),.3))
        implicito(lambda X,Y,Z:np.minimum(f(X,Y,Z),np.maximum(np.abs(Z-.05)-.12,.72-np.hypot(X-cx,(Y-.3)*1.2)))+.02*ruido3(X,Y,Z,2.4,4),(cx-1.3,-.8,-2),(cx+1.3,1.4,2.6),.034,pl,1)
        tubo([(cx+math.cos(a)*.90,.3+math.sin(a)*.76,.05+.05*math.sin(a*14)) for a in np.linspace(-2.9,.2,60)],.032,fl,3); tubo(curva([(cx+.05,-.45,-.15),(cx+.08,-.62,-.9),(cx-.12,-.5,-1.7),(cx+.18,-.45,-2.3),(cx-.05,-.4,-2.9)],8),.034,fl,3,[1-.6*i/32 for i in range(33)])
    for (x,z,a,L) in((.05,2.15,.5,.72),(-.35,-2.35,-.35,.80),(3.35,-1.9,1.0,.62)):
        o=bola(1,(x,.2,z),vi,(L,.16,.17),.02,sub=5); o.rotation_euler=(0,a,0); d=V((math.cos(a),0,-math.sin(a))); [bola(.035,V((x,.03,z))+d*L*t,cl,(1.6,.6,1),sub=2) for t in(-.45,-.15,.2,.5)]
    estudio((.6,-14,4.2),(0,0,0),60); luz((0,-7,1),(0,0,0),210,(1,.97,.94),3.5); rende('fitoplancton',1240,1060,pecas=G)
elif q=='parda':
    la=T('la','#5a4a14','#b09434',2.4,rel=.35,verniz=.9,rug=.25); l2=T('l2','#6a5a1c','#c4a844',2.4,rel=.35,verniz=.9,rug=.25); es=T('es','#5a4414','#b8983c',4,verniz=.8); bo=T('bo','#8a7424','#ecd880',4,verniz=1,rug=.18); ro=T('ro','#4a5050','#a4aca4',2.5,rel=.85,sss=.05,verniz=.15); ne=T('ne','#4a3a10','#a08434',4); go=T('go','#a8742c','#f4cc78',4)
    E=curva([(0,.2,-2.6),(.10,.1,-1.6),(-.08,.1,-.6),(.10,.1,.5),(-.04,.1,1.6),(.05,.1,2.5)],10); tubo(E,.13,es,7,[1.2-.5*i/50 for i in range(51)])
    with grupo(G,'laminas'):   # fitas compridas, de borda franzida, que a água dobra
        for i,(k,s_) in enumerate(((7,1),(12,-1),(17,1),(22,-1),(27,1),(32,-1),(37,1),(42,-1),(46,1),(50,-1))):
            p=E[k]; L=2.7-.10*i; u=.10+.115*i; b=p+V((math.cos(u)*s_,0,math.sin(u)))*.34; W=.27-.006*i; n=70; vs=[];fs=[]
            c=V(b); 
            for a in range(n+1):
                t=a/n; g=u+.75*math.sin(t*3.0+i*.5)*(.35+.5*t)-.25*t; d=V((math.cos(g)*s_,.10*math.sin(t*5+i),math.sin(g))); nn=V((-d.z,0,d.x)).normalized(); c=c+d*L/n; w=W*min(1,(t*9+.12))**.6*(1-t**3.2)**.6+.004
                for q_ in range(9): v=(q_-4)/4; vs.append(c+nn*w*v+V((0,-.16+.09*(i%3)+.085*abs(v)**2.2*math.sin(t*46+v*1.4+i)-.05*(1-v*v),0)))
                if a: fs+=[(a*9+q_,a*9+q_+1,(a-1)*9+q_+1,(a-1)*9+q_) for q_ in range(8)]
            me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('l',me); bpy.context.scene.collection.objects.link(o); me.materials.append(la if i%2 else l2); m_=o.modifiers.new('s','SOLIDIFY'); m_.thickness=.03; m_=o.modifiers.new('b','SUBSURF'); m_.levels=m_.render_levels=1; liso(o)
            tubo([p,p.lerp(b,.5),b],.05,es,4); bola(.17,p.lerp(b,.72)+V((0,-.06,0)),bo,(1.15,.95,.95),.03,sub=4)
    bola(.0001,(0,0,-49),es,sub=1)
    # flutuador aberto
    with grupo(G,'flutuador'): p=V((-1.95,-.35,-1.15)); implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=.52-np.sqrt((X-p.x)**2+(Y-p.y)**2+(Z-p.z)**2)),.10-k),Y-p.y),(p.x-.6,p.y-.05,p.z-.6),(p.x+.6,p.y+.6,p.z+.6),.026,bo,1); tubo(curva([p+V((.38,.1,-.34)),p+V((.7,.12,-.6)),V((-.6,.1,-1.95)),V((0,.12,-1.9))],5),.05,es,4)
    for k in range(17): a=k*2.4; r=.45+.75*(k%5)/4; tubo(curva([(0,.2,-2.5),(math.cos(a)*r*.45,.2+math.sin(a)*r*.4,-2.62),(math.cos(a)*r*.9,.2+math.sin(a)*r*.8,-2.86),(math.cos(a)*r*1.1,.2+math.sin(a)*r,-3.12)],4),.085,es,5,[1.1-.6*i/12 for i in range(13)])
    implicito(lambda X,Y,Z:elip(X,Y,Z,(0,.3,-3.45),(2.1,1.2,.62))+.14*ruido3(X,Y,Z,1.1,5),(-2.3,-1.1,-4.2),(2.3,1.7,-2.7),.05,ro,1)
    estudio((.8,-15,1.6),(0,0,-.2),60); luz((0,-7,1),(0,0,0),220,(1,.96,.9),4); rende('alga-parda',1000,1240,pecas=G)
elif q=='soro':
    ep=[T('e0','#6f9a34','#cce48c',3),T('e1','#7aa63c','#d6ec98',3)]; pa=[T('p0','#3f7a28','#98cc60',3),T('p1','#4a8a30','#a8d870',3)]; ind=T('ind','#a8885a','#f0dcb0',3,sss=.5); sp=T('sp','#a8601c','#f8bc6c',3,sss=.4); an=T('an','#6a2f10','#c87838',4); es=T('es','#4a2a14','#b87a44',5,rel=.7); xi=T('xi','#a8344a','#f08a94',4); pe=T('pe','#c89a5c','#ffe4b0',4)
    for i in range(17): caixa(.42,.7,.22,(-3.4+i*.425,.35,2.35),ep[i%2],.5,.05,i%8,3); (caixa(.42,.7,.20,(-3.4+i*.425,.35,.95),ep[i%2],.5,.05,i%8,3) if abs(-3.4+i*.425)>.25 else None)
    for i in range(20): caixa(.33,.7,.52,(-3.45+i*.362,.35,1.97),pa[i%2],.5,.05,i%8,3); [bola(.045,(-3.45+i*.362+dx,-.02,1.97+dz),pa[1-i%2],sub=2) for dx,dz in((-.09,.14),(.09,.05),(-.07,-.10),(.08,-.17))]
    for i in range(24): x=-3.4+i*.30; (bola(.17,(x,.35,1.40+.16*(i%2)*1),pa[i%2],(1.05,1.2,.9),.15,sub=4,semente=i%7) if abs(x)>.30 else None); (bola(.15,(x+.12,.38,1.20),pa[(i+1)%2],(1,1.2,.9),.15,sub=4,semente=i%5) if abs(x)>.35 else None)
    for k in range(7): a=k*.9; bola(.10,(math.cos(a)*.14,-.02,1.42+math.sin(a)*.14),xi,(1,.7,1),sub=3)
    implicito(lambda X,Y,Z:funde(cone(X,Y,Z,(0,.3,1.2),(0,.3,-.75),.26,.15),elip(X,Y,Z,(0,.3,.98),(.62,.4,.20)),.2),(-.8,-.2,-1.1),(.8,.8,1.4),.03,pe,2)
    with grupo(G,'indusio'): implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=1-np.sqrt((X/3.05)**2+((Y-.3)/1.4)**2+((Z-.55)/1.62)**2))*1.4,.085-k*1.4),np.minimum(-.05-Z+.02*np.sin(X*9),Y-.22)),(-3.2,.1,-1.4),(3.2,1.9,.1),.034,ind,2)
    def esp(p,a,s,aberto=False):
        c=V(p); d=V((math.cos(a),0,math.sin(a))); r=.36*s
        if not aberto: implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=r-np.sqrt((X-c.x)**2+((Y-c.y)*1.2)**2+(Z-c.z)**2)),.05-k),Y-c.y+.10),(c.x-r-.1,c.y-.15,c.z-r-.1),(c.x+r+.1,c.y+r+.1,c.z+r+.1),.022,sp,1); [bola(.072*s,c+V((math.cos(k*2.4)*.62*r*(k/9)**.5,-.05,math.sin(k*2.4)*.62*r*(k/9)**.5)),es,ondula=.12,sub=3,semente=k%5) for k in range(10)]
        else: implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=r-np.sqrt((X-c.x)**2+((Y-c.y)*1.2)**2+(Z-c.z)**2)),.05-k),np.maximum(Y-c.y+.10,-9)-0+np.minimum(0,(.12-((X-c.x)*d.x+(Z-c.z)*d.z))*4)),(c.x-r-.1,c.y-.15,c.z-r-.1),(c.x+r+.1,c.y+r+.1,c.z+r+.1),.022,sp,1)
        n=13
        for k in range(n): t=a+math.pi*.55+k*(1.30*math.pi)/(n-1) if not aberto else a+math.pi*.55+k*(.92*math.pi)/(n-1); q_=c+V((math.cos(t),0,math.sin(t)))*r*1.03; o=bola(.062*s,q_,an,(1.15,1.6,.85),sub=3); o.rotation_euler=(0,-t+math.pi/2,0)
    with grupo(G,'esporangios'):
        for x,z,s,ab in((-.95,.25,1,0),(-1.75,.10,.95,0),(-.62,-.62,.95,0),(-1.45,-.62,.9,0),(.95,.22,1,0),(1.75,.12,.95,0),(.66,-.66,1,0),(1.62,-.72,1.05,1)):
            b=V((.12*(1 if x>0 else -1),.25,min(.9,z+.55))); a=math.atan2(z-b.z,x-b.x); m=b.lerp(V((x,.15,z)),.55)+V((0,0,.12)); tubo(curva([b,m,V((x,.12,z))-V((math.cos(a),0,math.sin(a)))*.33*s],4),.055,pe,4); esp((x,.12,z),a,s,ab)
    with grupo(G,'esporos'):
        for k in range(22): t=R.uniform(-1.35,-.1); d=R.uniform(.35,1.9); bola(.072,(1.72+math.cos(t)*d,-.15+R.uniform(-.2,.2),-.80+math.sin(t)*d*.85),es,ondula=.12,sub=3,semente=k%5)
    estudio((.5,-15,.8),(0,0,.3),60); luz((0,-7,-1),(0,0,0),210,(1,.95,.88),4); rende('soro-corte',1240,900,pecas=G)
elif q=='protalo':
    ce=[T(f'c{i}',a,b,3,verniz=.8,sss=.45) for i,(a,b) in enumerate((('#4f8f2a','#b4e070'),('#5a9c30','#c0e87c'),('#458424','#a4d460')))]; bo=T('bo','#8a7a3a','#e0cc8c',4,sss=.4); an=T('an','#c88a1c','#ffe08c',4); ar=T('ar','#a83a5a','#f8a0b0',4); nu=T('nu','#3f6a1c','#7aac3c',4); ri=T('ri','#a8804c','#f0d8ac',4,sss=.4); fo=T('fo','#3f7a24','#9ad05c',3,rel=.4,verniz=.7); ca=T('ca','#6a8a34','#c8e088',4)
    C=[(p.x,p.z) for p in curva([(0,0,1.05),(.55,0,1.75),(1.35,0,1.80),(2.0,0,1.15),(2.05,0,.25),(1.55,0,-.75),(.75,0,-1.55),(0,0,-2.0),(-.75,0,-1.55),(-1.55,0,-.75),(-2.05,0,.25),(-2.0,0,1.15),(-1.35,0,1.80),(-.55,0,1.75),(0,0,1.05)],6)[:-1]]; g=contorno(C); ins=lambda x,z:g(np.array([[x]]),np.array([[z]])).item()
    y=lambda x,z:.10*math.sin(x*2.2)*math.cos(z*1.8)-.10*max(0,1-abs(x)*1.2)
    for j in range(26):
        for i in range(26):
            x=-2.3+i*.185+(j%2)*.0925; z=-2.1+j*.165; d=ins(x,z)
            if d>.02: o=bola(.118,(x,y(x,z),z),ce[(i*5+j*3)%3],(1,1.1+.9*max(0,1-abs(x)*1.4)*(z<1.0),.98),.08,sub=3,semente=(i+j)%7); (bola(.032,(x+.03,y(x,z)-.115,z+.02),nu,sub=1) if (i+j)%2 else None)
    for k in range(34): x=R.uniform(-.55,.55); z=R.uniform(-1.95,-.95); (tubo(curva([(x,-.1,z),(x*1.4+R.uniform(-.2,.2),-.3,z-.5),(x*1.8+R.uniform(-.4,.4),-.25,z-1.0-R.uniform(0,.5))],4),.020,ri,3,[1-.07*i for i in range(9)]) if ins(x,z)>0 else None)
    with grupo(G,'anteridios'):
        for x,z in((-.55,-.72),(-.18,-1.02),(.42,-.80),(.12,-.62),(-.42,-1.28),(.38,-1.25),(-.85,-.35),(.82,-.42)): bola(.125,(x,y(x,z)-.20,z),an,ondula=.04,sub=4); [bola(.028,(x+math.cos(a)*.06,y(x,z)-.315,z+math.sin(a)*.06),bo,sub=2) for a in(0,2.1,4.2)]
    with grupo(G,'arquegonios'):
        for x,z in((-.30,.62),(.02,.45),(.32,.62),(-.14,.18),(.20,.16)): tubo(curva([(x,y(x,z)-.10,z),(x,y(x,z)-.30,z-.02),(x+.01,y(x,z)-.46,z-.10)],4),.085,ar,6,[1.35-.07*i for i in range(9)]); bola(.035,(x+.01,y(x,z)-.53,z-.12),nu,sub=2)
    with grupo(G,'esporofito'):
        P=curva([(.02,-.45,.42),(.10,-.75,1.0),(.02,-.8,1.9),(.18,-.75,2.6)],8); tubo(P,.055,ca,5,[1.2-.5*i/24 for i in range(25)])
        for s,L,b in((-1,1.0,.95),(1,1.05,.55)):
            for lob in(-.5,0,.5):
                a=b+lob*.75*1; d=V((s*math.cos(a),0,math.sin(a))); n=V((-d.z,0,d.x)); o=P[-1]; W=.21; folha([(c.x,c.z) for c in(o,o+d*L*.35+n*W,o+d*L*.75+n*W*1.3,o+d*L+n*W*.4,o+d*L-n*W*.4,o+d*L*.75-n*W*1.3,o+d*L*.35-n*W)],y=-.75,esp=.022,m=fo,onda=.04,nerv=(ca,[((o.x,o.z),((o+d*L*.9).x,(o+d*L*.9).z),.018)]))
    estudio((.4,-14,1.2),(0,0,.2),60); luz((0,-7,1),(0,0,0),210,(1,.97,.9),3.5); rende('protalo',1000,1160,pecas=G)
elif q=='musgo':
    fo=[T(f'f{i}',a,b,4,verniz=.6,sss=.5) for i,(a,b) in enumerate((('#3f7a1c','#a8d850'),('#5a9428','#c4e868')))]; ca=T('ca','#6a7a2c','#c0cc78',4); se=T('se','#a8401c','#f4905c',4,verniz=.8); cp=T('cp','#a8641c','#f8c878',3,verniz=.8); op=T('op','#a83a1c','#f08058',4,verniz=.8); es=T('es','#5a7a1c','#c8e070',5); ri=T('ri','#6a4424','#c09060',4)
    C=[(0,0),(.075,.12),(.07,.30),(0,.62),(-.07,.30),(-.075,.12)]; L=[]
    for m in fo: 
        me=bpy.data.meshes.new('f'); vs=[(0,0,0)]; 
        P=[(0,0,0),(.075,.03,.10),(.085,.05,.24),(.05,.05,.42),(0,-.04,.62),(-.05,.05,.42),(-.085,.05,.24),(-.075,.03,.10),(0,-.015,.10),(0,-.01,.24),(0,-.015,.42)]; me.from_pydata(P,[],[(0,1,8),(0,8,7),(1,2,9,8),(7,8,9,6),(2,3,10,9),(6,9,10,5),(3,4,10),(5,10,4)]); o=bpy.data.objects.new('f',me); bpy.context.scene.collection.objects.link(o); o.location=(0,0,-50); me.materials.append(m); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.016; s=o.modifiers.new('b','SUBSURF'); s.levels=s.render_levels=2; L.append(malha(liso(o))); L[-1].location=(0,0,-50)
    def pe(x,y,h,inc,e=1):
        P=curva([(x,y,-1.6),(x+inc*.4,y,-1.6+h*.5),(x+inc,y,-1.6+h)],12); tubo(P,.045*e,ca,4)
        for i in range(len(P)*3): 
            u=i/(len(P)*3); p=P[int(u*(len(P)-1))]; a=i*2.4; el=.55+.75*u; d=V((math.cos(a)*math.cos(el),math.sin(a)*math.cos(el),math.sin(el))); o=copia(L[i%2],p,e=e*(.8+.5*math.sin(math.pi*min(1,u+.15)))*1.05); o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
        return P[-1]
    T0=[pe(*a) for a in((-1.7,.1,1.7,-.25),(-.85,.0,2.1,-.08),(.0,-.1,1.8,.06),(.9,.05,2.15,.10),(1.75,.1,1.65,.25),(-1.3,.7,1.9,-.1),(.45,.7,2.1,0),(1.35,.7,1.8,.1),(-.4,.8,1.9,0),(-2.2,.5,1.3,-.35),(2.25,.5,1.25,.35))]
    def caps(p,corte):
        c=V(p); 
        implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=funde(elip(X,Y,Z,(c.x,c.y,c.z+.42),(.30,.30,.46)),cone(X,Y,Z,(c.x,c.y,c.z-.12),(c.x,c.y,c.z+.2),.07,.2),.15)),(.055-k) if corte else 9),np.minimum(c.z+.74-Z,(Y-c.y+.02) if corte else 9)),(c.x-.4,c.y-.4,c.z-.2),(c.x+.4,c.y+.4,c.z+.95),.022,cp,1)
        if corte: 
            tubo([(c.x,c.y+.02,c.z+.05),(c.x,c.y+.02,c.z+.4),(c.x,c.y+.02,c.z+.72)],.05,ca,4)
            for k in range(46): a=R.uniform(0,6.28); r=R.uniform(.10,.22); bola(.034,(c.x+math.cos(a)*r,c.y+abs(math.sin(a))*.12-.03,c.z+R.uniform(.12,.66)),es,ondula=.1,sub=2,semente=k%5)
            z=c.z+1.15; 
        else: z=c.z+.76
        implicito(lambda X,Y,Z:np.minimum(cone(X,Y,Z,(c.x,c.y,z),(c.x+.03,c.y,z+.30),.25,.07),Z-z),(c.x-.4,c.y-.4,z-.1),(c.x+.4,c.y+.4,z+.45),.022,op,1)
    with grupo(G,'esporofito'):
        for i,(k,h,dx,c) in enumerate(((1,1.55,-.15,False),(3,1.75,.12,True),(6,1.2,.0,False))): p=T0[k]; P=curva([p-V((0,0,.15)),p+V((dx*.3,0,h*.5)),p+V((dx,0,h))],8); tubo(P,.030,se,4); caps(P[-1],c)
    with grupo(G,'esporos'):
        p=T0[3]+V((.12,0,1.75))
        for k in range(16): bola(.034,(p.x+R.uniform(-.25,.9),p.y+R.uniform(-.3,.2),p.z+.85+R.uniform(-.15,.6)),es,ondula=.1,sub=2,semente=k%5)
    bloco(te(),-1.52,.85,2.8,1.4)
    for k in range(38): x=R.uniform(-2.3,2.3); tubo(curva([(x,-.60,-1.60),(x+R.uniform(-.1,.1),-.66,-1.85),(x+R.uniform(-.2,.2),-.64,-2.15)],3),.016,ri,2)
    estudio((.6,-14,1.6),(0,0,.2),60); luz((0,-7,1),(0,0,0),210,(1,.97,.88),3.5); rende('musgo',1080,1080,pecas=G)
elif q=='samambaia':
    fo=[T(f'f{i}',a,b,3,rel=.4,verniz=.6,sss=.45) for i,(a,b) in enumerate((('#2f6a1c','#86c448'),('#3f7a24','#98d058')))]; ra=T('ra','#7a5a24','#d0ac60',4); ri=T('ri','#4a3018','#a47c4c',4,rel=.8); br=T('br','#6a8a34','#d0e490',4,verniz=.8); pl=T('pl','#8a6434','#e0bc84',4); xi=T('xi','#a8344a','#f08a94',4); so=T('so','#7a4014','#d8924c',5)
    B=[]
    for m in fo:   # pina recortada
        P=[(0,0)]
        for i in range(7): x=.06+i*.10; w=.115*(1-(i/7.6)**2)**.5+.02; P+=[(x,w*.72),(x+.05,w)]
        P+=[(.80,0)]+[(x,-z) for x,z in reversed(P[1:])]; g=contorno(P); o=implicito(lambda X,Y,Z:np.minimum(.014-np.abs(Y-.05*np.abs(Z)*2+.06*X*X),g(X[:,0,:],Z[:,0,:])[:,None,:].repeat(X.shape[1],1)*.7),(-.05,-.12,-.2),(.9,.12,.2),.0125,m,1); o=malha(o); o.location=(0,0,-50); B.append(o)
    def fronde(P,e,s0=.12):
        P=curva(P,10); n=len(P); tubo(P,.055*e,ra,5,[1.2-.95*i/(n-1) for i in range(n)]); m=24
        for k in range(m):
            u=s0+(1-s0)*k/(m-1); i=min(n-2,int(u*(n-1))); p=P[i].lerp(P[i+1],u*(n-1)-i) if i+1<n else P[-1]; t=(P[i+1]-P[max(0,i-1)]).normalized(); L=e*1.55*math.sin(math.pi*min(1,.16+.84*(u-s0)/(1-s0)))**.8*(1-.25*u)+.06
            for s in(-1,1):
                nrm=V((-t.z,0,t.x))*s; d=(nrm*.88+t*.48+V((0,-.10*s,0))).normalized(); zz=d.cross(V((0,1,0))).normalized(); yy=zz.cross(d); import mathutils; M=mathutils.Matrix((d,yy,zz)).transposed(); o=copia(B[(k+(s>0))%2],p,M.to_euler(),(L,1.3,L*.62))
    with grupo(G,'frondes'):
        fronde([(-.35,.2,-1.55),(-.95,.25,-.4),(-1.75,.25,.75),(-2.75,.1,1.25)],1.0); fronde([(0,.35,-1.5),(-.1,.4,0),(.05,.4,1.4),(.35,.3,2.6)],1.12); fronde([(.35,.2,-1.55),(1.0,.2,-.4),(1.85,.2,.6),(2.85,.05,.95)],1.0)
    with grupo(G,'baculo'):
        for x,h,r in((.62,1.25,.30),(-.62,.85,.22)):
            P=[V((x,-.25,-1.55)),V((x+.02,-.3,-1.55+h*.5)),V((x+.06,-.32,-1.55+h))]; c=V((x+.06-r*(1 if x>0 else -1),-.32,-1.55+h)); sg=1 if x>0 else -1; P+=[c+V((math.cos(a)*sg,0,math.sin(a)))*r*math.exp(-a*.17) for a in np.arange(.3,11,.35)]; tubo(P,.085,br,6,[1]*3+[1-.75*i/len(P) for i in range(len(P)-3)]); [tubo([p,p+V((R.uniform(-.1,.1),-.06,R.uniform(-.08,.08)))],.010,pl,2) for p in P for _ in(0,1)]
    implicito(lambda X,Y,Z:np.minimum(cone(X,(Y-.2)*1.1,Z,(-1.9,0,-1.78),(1.9,0,-1.62),.24,.32)+.06*ruido3(X,Y,Z,3,3),np.maximum(Y+.05,.9-X)),(-2.4,-.4,-2.3),(2.5,.9,-1.1),.034,ri,1)
    for x,z in((1.35,-1.62),(1.62,-1.72),(1.62,-1.52),(1.9,-1.62),(1.15,-1.70)): bola(.075,(x,-.06,z),xi,(1.5,.5,1),sub=3)
    for k in range(17): x=-1.8+k*.22; P=curva([(x,-.02,-1.88),(x*1.05,-.05,-2.25),(x*1.12+R.uniform(-.10,.10),-.05,-2.65),(x*1.2+R.uniform(-.2,.2),0,-3.05)],4); tubo(P,.030,ri,3,[1-.06*i for i in range(13)])
    estudio((.5,-15,1.4),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.97,.88),4); rende('samambaia',1240,1160,pecas=G)
elif q=='pinha':
    es=T('es','#6a3f1c','#c88c50',3,rel=.8,fino=26); e2=T('e2','#8a5a2c','#e4b478',3,rel=.6); ei=T('ei','#a87844','#f4d8a4',3,rel=.6); sm=T('sm','#4a2410','#a8643a',4,verniz=.8); as_=T('as_','#c89a5c','#ffeccc',3,sss=.5,rel=.3); em=T('em','#d8d0a8','#fffff0',4,sss=.5); eb=T('eb','#5a9a34','#c8ec94',4); po=T('po','#d8a81c','#fff08c',4); ga=T('ga','#4a3020','#9a7450',4,rel=.8); fo=T('fo','#1f5a34','#6ab478',3,verniz=.6)
    H=4.4
    for k in range(86):   # escamas em espiral; a metade da frente sai
        u=k/85; a=k*2.39996; z=-1.95+H*u*.93; r=1.72*math.sin(math.pi*min(1,.18+.80*u))**.75*(1-.18*u)+.12; y=math.sin(a); x=math.cos(a)
        if y<-.16: continue
        d=V((x,y,.62+.55*u)).normalized(); L=r*1.10; b=V((x*.12,y*.12+.05,z)); 
        P=[b,b+d*L*.5-V((0,0,.05)),b+d*L*.86+V((0,0,.02)),b+d*L+V((0,0,.10))]; o=tubo(P,.17,es if k%2 else e2,6,[.35,.72,1.35,.70]); 
        bola(.215,b+d*L*.98+V((0,-.03,.05)),e2,(1.15,1,.80),.10,sub=4,semente=k%7); bola(.07,b+d*L*1.10+V((0,-.12,.07)),es,(1,1,.8),.1,sub=3)
        if abs(y)<.62 and .08<u<.80: s=b+d*L*.42+V((0,-.06,.13)); o=bola(.12,s,sm,(1.5,.8,.8),.05,sub=3); o.rotation_euler=(0,-math.atan2(d.z,x),0); o=bola(.16,s+d*L*.26+V((0,0,.03)),as_,(1.7,.7,.22),.05,sub=3); o.rotation_euler=(0,-math.atan2(d.z,x),0)
    tubo([(0,.02,-2.35),(0,.0,-1),(0,.0,.8),(0,.02,2.35)],.24,ei,8,[1.1,1.15,.9,.3]); tubo([(0,.05,-2.2),(-.05,.05,-2.65),(-.25,.05,-3.0)],.20,ga,7)
    with grupo(G,'semente'):
        c=V((2.95,-.2,-.55)); implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=elip(X,Y,Z,c,(.52,.42,.86))),.075-k),Y-c.y),(c.x-.7,c.y-.05,c.z-1),(c.x+.7,c.y+.6,c.z+1),.025,sm,1); implicito(lambda X,Y,Z:np.minimum(np.minimum(elip(X,Y,Z,c,(.52,.42,.86))-.085,Y-c.y-.03),-elip(X,Y,Z,(c.x,c.y,c.z),(.18,.2,.58))),(c.x-.6,c.y-.05,c.z-1),(c.x+.6,c.y+.5,c.z+1),.025,em,1); tubo([(c.x,c.y+.06,c.z-.45),(c.x,c.y+.04,c.z),(c.x,c.y+.06,c.z+.15)],.085,eb,6); [tubo([(c.x,c.y+.04,c.z+.10),(c.x+s,c.y+.02,c.z+.45)],.032,eb,4) for s in(-.09,-.03,.03,.09)]
        folha([(2.72,.18),(2.50,.95),(2.62,1.75),(3.0,2.05),(3.36,1.70),(3.42,.95),(3.18,.18)],y=0,esp=.025,m=as_,onda=.05,nerv=(ei,[((2.9,.2),(2.75,1.6),.012),((2.95,.2),(3.0,1.8),.012),((3.02,.2),(3.22,1.55),.012)]))
    with grupo(G,'polen'):
        for x,z,e in((-2.75,1.35,1),(-3.1,.35,.8),(-2.55,2.15,.7)): bola(.22*e,(x,-.2,z),po,(1.1,1,.85),.05,sub=4); [bola(.17*e,(x+s*.25*e,-.18,z+.12*e),as_,(1,1,1),.06,sub=4) for s in(-1,1)]
    estudio((.6,-15,1.6),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.95,.86),4); rende('pinha-corte',1240,1100,pecas=G)
elif q in('flor','fruto'):
    pt=T('pt','#d8567a','#ffd4e0',2,rel=.25,sss=.5,verniz=.4); vp=T('vp','#b83a62','#f490b0',4); fo=T('fo','#3f7a24','#9ad05c',3,rel=.45,verniz=.6); ca=T('ca','#5a8a34','#c4e08c',4); ov=T('ov','#7aa83c','#dcf0a4',4,sss=.4); oo=T('oo','#e0d0a0','#fffef0',4,sss=.4); fi=T('fi','#e0b0b8','#fff4f4',4); an=T('an','#c8841c','#ffe07c',4,rel=.6); eg=T('eg','#d8b83c','#fff4a4',4,verniz=1); tb=T('tb','#a8481c','#ffb070',4); nu=T('nu','#a8344a','#f49aa4',5)
    if q=='flor':
        def pet(a,L,W,y,nome=None):
            d=V((math.cos(a),0,math.sin(a))); n=V((-d.z,0,d.x)); o=V((0,0,-.35))+d*.30; C=[o,o+d*L*.25+n*W*.42,o+d*L*.58+n*W*.98,o+d*L*.86+n*W*.90,o+d*L*1.0+n*W*.35,o+d*L*.95,o+d*L*1.0-n*W*.35,o+d*L*.86-n*W*.90,o+d*L*.58-n*W*.98,o+d*L*.25-n*W*.42]; folha([(c.x,c.z) for c in C],y=y,esp=.028,m=pt,onda=.07,dobra=-.05,nerv=(vp,[((o.x,o.z),((o+d*L*.8+n*W*t).x,(o+d*L*.8+n*W*t).z),.011) for t in(-.6,-.32,0,.32,.6)]))
        with grupo(G,'petalas'): pet(math.pi/2,2.7,1.10,1.15); pet(math.pi/2+1.02,2.65,1.12,.85); pet(math.pi/2-1.02,2.65,1.12,.90); pet(math.pi/2+1.95,2.35,.95,.55); pet(math.pi/2-1.95,2.35,.95,.60)
        with grupo(G,'estames'):
            for k,(x,z,y) in enumerate(((-1.45,1.05,.25),(-1.0,1.62,.45),(-.52,1.9,.55),(.52,1.95,.5),(1.02,1.58,.4),(1.48,1.0,.2))): P=curva([(x*.18,.1+y*.3,-.45),(x*.55,y*.7,.4*z),(x,y,z)],6); tubo(P,.040,fi,4); [bola(.17,(x+s*.085,y-.05,z+.08),an,(.55,.6,1.25),.06,sub=4) for s in(-1,1)]; [bola(.024,(x+R.uniform(-.2,.2),y-.16,z+.08+R.uniform(-.2,.2)),eg,sub=2) for _ in range(7)]
        oval=lambda X,Y,Z:funde(elip(X,Y,Z,(0,0,-.72),(.62,.58,.66)),cone(X,Y,Z,(0,0,-.2),(0,0,1.45),.17,.12),.2); est=lambda X,Y,Z:elip(X,Y,Z,(0,0,1.55),(.33,.30,.15))+.04*ruido3(X,Y,Z,5,3)
        implicito(lambda X,Y,Z:np.minimum(np.minimum(np.maximum(oval(X,Y,Z),est(X,Y,Z)),-elip(X,Y,Z,(0,0,-.72),(.42,.42,.46))),np.maximum(Y+.0,np.where(Z>1.36,9,-9))),(-.8,-.5,-1.5),(.8,.8,1.8),.024,ov,1)
        implicito(lambda X,Y,Z:np.minimum(np.minimum(elip(X,Y+0*X,Z,(0,.05,-.74),(.30,.28,.36)),.055-elip(X,Y,Z,(0,.05,-.74),(.30,.28,.36))),Y-.0),(-.4,-.05,-1.2),(.4,.4,-.3),.018,oo,1); implicito(lambda X,Y,Z:np.minimum(elip(X,Y,Z,(0,.05,-.74),(.30,.28,.36))-.055,Y-.05),(-.4,-.05,-1.2),(.4,.4,-.3),.018,vp,1); bola(.055,(0,-.0,-.56),eg,sub=3); bola(.045,(-.03,.0,-.74),nu,sub=3); bola(.045,(.04,.0,-.78),nu,sub=3); tubo([(0,.05,-1.08),(0,.05,-1.2)],.07,oo,4)
        with grupo(G,'tubo'): bola(.075,(.03,-.05,1.74),an,sub=3); tubo(curva([(.03,-.06,1.70),(.02,-.05,1.2),(-.02,-.05,.6),(.02,-.05,.05),(.0,-.06,-.30),(0,-.05,-.50)],7),.028,tb,4); bola(.022,(.012,-.09,.0),eg,sub=2); bola(.022,(.0,-.09,-.10),eg,sub=2)
        implicito(lambda X,Y,Z:np.minimum(funde(elip(X,Y,Z,(0,.05,-1.35),(.72,.6,.30)),cone(X,Y,Z,(0,.05,-1.4),(0,.05,-2.7),.22,.13),.2),9),(-.9,-.7,-2.9),(.9,.8,-.9),.032,ca,2)
        for s in(-1,1): folha([(s*.45,-1.32),(s*.95,-1.05),(s*1.45,-1.08),(s*1.80,-1.32),(s*1.35,-1.45),(s*.85,-1.50)],y=.1,esp=.03,m=fo,onda=.04,nerv=(ca,[((s*.5,-1.38),(s*1.65,-1.32),.018)]))
        estudio((.4,-14,1.4),(0,0,0),60); luz((0,-7,1),(0,0,0),200,(1,.96,.92),3.5); rende('flor-corte',1160,1080,pecas=G)
    else:
        ps=T('ps','#b8322c','#f8a858',1.6,rel=.5,fino=70,verniz=.1); po=T('po','#e0862a','#ffd880',2.2,rel=.3,verniz=.8,sss=.5); cr=T('cr','#6a2c14','#c07848',4,rel=.9,fino=18); sm=T('sm','#8a5428','#dca868',4); co=T('co','#e8dcc0','#fffef6',4); vm=T('vm','#b82c34','#ff8a78',4); em=T('em','#7aa83c','#d8f0a0',4)
        f=lambda X,Y,Z:(1-np.sqrt((X/2.1)**2+(Y/2.0)**2+((Z)/1.98)**2))*2.0-.22*np.exp(-((X)**2+(Y)**2)*3.5)*(Z>0)-.06*np.exp(-(X+.02)**2*60)*(Y>0)
        B=((-2.3,-.1,-2.2),(2.3,2.2,2.2)); car=lambda X,Y,Z:elip(X,Y,Z,(0,.0,-.05),(.86,.80,1.08))+.07*ruido3(X,Y,Z,2.6,4)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=f(X,Y,Z)),.055-k),Y+.02),*B,.036,ps,1); implicito(lambda X,Y,Z:np.minimum(np.minimum(f(X,Y,Z)-.055,-car(X,Y,Z)-.10),Y+.0),*B,.040,po,1); implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=car(X,Y,Z)+.10),.10-k),Y+.01),*B,.034,vm,1)
        for k in range(26): a=6.283*k/26; p=V((math.cos(a)*.93,-.03,-.05+math.sin(a)*1.15)); tubo([p,p+V((math.cos(a)*.35,-.01,math.sin(a)*.35)),p+V((math.cos(a+.1)*.62,.0,math.sin(a+.1)*.62))],.018,vm,2,[1.4,1,.3])
        with grupo(G,'caroco'): implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=car(X,Y,Z)),.24-k),Y+.02),(-1.1,-.1,-1.4),(1.1,1.1,1.3),.026,cr,1)
        with grupo(G,'semente'): implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=elip(X,Y,Z,(0,.1,-.05),(.46,.40,.72))),.05-k),Y+.02),(-.6,-.1,-.9),(.6,.6,.8),.02,sm,1); [implicito(lambda X,Y,Z:np.minimum(elip(X,Y,Z,(0,.1,-.05),(.46,.40,.72))-.055,np.minimum(Y+.05,s*X-.012)),(-.6,-.1,-.9),(.6,.6,.8),.02,co,1) for s in(-1,1)]; bola(.075,(0,-.06,.44),em,(.8,.7,1.5),sub=3)
        with grupo(G,'folha'):
            tubo(curva([(0,.0,1.70),(.02,.02,2.1),(-.15,.05,2.55)],5),.09,cr,6); folha([(.05,2.02),(.55,2.55),(1.25,2.80),(1.95,2.72),(2.65,2.30),(1.95,2.12),(1.2,1.98),(.55,1.92)],y=-.05,esp=.03,m=fo,onda=.08,nerv=(ca,[((.05,2.02),(2.5,2.32),.030)]+[((.45+.38*i,2.07+.05*i),(.75+.38*i,2.45+.03*i),.014) for i in range(5)]+[((.45+.38*i,2.07+.05*i),(.80+.36*i,1.98+.05*i),.012) for i in range(5)]))
        estudio((.4,-14,1.6),(0,0,.2),60); luz((0,-7,1),(0,0,0),210,(1,.95,.88),3.5); rende('fruto-corte',1080,1160,pecas=G)
elif q=='luz':
    ce=[T(f'c{i}',a,b,3,sss=.5,verniz=.6) for i,(a,b) in enumerate((('#7aac3c','#dcf4a0'),('#88b848','#e6f8b0')))]; ep=[T(f'e{i}',a,b,3,sss=.4,verniz=.7) for i,(a,b) in enumerate((('#4f8a28','#a8d864'),('#5a9630','#b4e070')))]; au=T('au','#d8481c','#ffb060',4,verniz=1); fo=T('fo','#3f7a24','#9ad05c',3,rel=.4,verniz=.6); nu=T('nu','#5a7a1c','#a0c450',4); te_=te(); ri=T('ri','#c8a878','#fff0d4',4); ca=T('ca','#5a8a34','#c4e08c',4); vx=T('vx','#a8344a','#f08a94',4)
    def caule(nome,cx,K,L=3.6,aux=lambda s,v:.5):
        """Caule em corte: colunas de células; do lado sombreado (esquerda) elas são mais longas, e por isso o caule dobra."""
        with grupo(G,nome):
            N=26; esp=lambda u:(lambda t:V((cx+(0 if K==0 else (1-math.cos(K*t*t))/K*1.0*L*.62),0,-1.7+(L*u if K==0 else L*(u-.16*K*t**3))))) (u)
            P=[esp(i/200) for i in range(201)]; tg=lambda i:(P[min(200,i+1)]-P[max(0,i-1)]).normalized()
            for c in range(-3,4):
                w=.205; lado=c*w; s=0; m=int(N*(1+.0*c)); i=0; k=0
                n=13 if K and c<0 else 18 if K and c>0 else 15 if K else 15
                for j in range(n):
                    u=(j+.5)/n; i=int(u*200); t=tg(i); nr=V((t.z,0,-t.x)); p=P[i]+nr*lado; comp=(P[min(200,int((j+1)/n*200))]+tg(min(200,int((j+1)/n*200))).cross(V((0,-1,0)))*0-P[int(j/n*200)]).length
                    a0=P[int(j/n*200)]+V((tg(int(j/n*200)).z,0,-tg(int(j/n*200)).x))*lado; a1=P[int((j+1)/n*200)]+V((tg(int((j+1)/n*200)).z,0,-tg(int((j+1)/n*200)).x))*lado; h=(a1-a0).length
                    o=caixa(w*.95,.5,h*.95,(0,0,0),(ep if abs(c)==3 else ce)[(j+c)%2],.5,.05,(j*3+c)%9,3); o.location=p+V((0,.1,0)); o.rotation_euler=(0,math.atan2(t.x,t.z),0); bola(.042,p+V((.02,-.16,-.05)),nu,(1,.6,1),sub=2)
                    if c in(-2,-1,1,2):
                        for _ in range(4): 
                            if R.random()<aux(c,u): bola(.043,p+nr*R.uniform(-.07,.07)+t*R.uniform(-.4,.4)*h+V((0,-.19,0)),au,sub=2)
            t=tg(200); nr=V((t.z,0,-t.x)); tp=P[-1]
            for s,L2 in((-1,1.05),(1,1.05)):
                d=(t*.75+nr*s*.75).normalized(); n=V((-d.z,0,d.x)); o=tp+nr*s*.25+t*.05; W=.30; folha([(c.x,c.z) for c in(o,o+d*L2*.3+n*W*.8,o+d*L2*.65+n*W,o+d*L2,o+d*L2*.65-n*W,o+d*L2*.3-n*W*.8)],y=.12,esp=.03,m=fo,onda=.05,nerv=(ca,[((o.x,o.z),((o+d*L2*.9).x,(o+d*L2*.9).z),.024)]))
            bola(.26,tp+t*.10+V((0,.05,0)),ep[1],(1.4,1,.9),.05,sub=4); [bola(.043,tp+nr*R.uniform(-.25,.25)+t*R.uniform(.0,.25)+V((0,-.22,0)),au,sub=2) for _ in range(9)]
            for k in range(9): x=cx+R.uniform(-.55,.55); tubo(curva([(x,-.30,-1.75),(x+R.uniform(-.25,.25),-.62,-2.05),(x+R.uniform(-.5,.5),-.64,-2.45)],3),.035,ri,3,[1-.11*i for i in range(7)])
    caule('reta',-2.0,0,aux=lambda c,u:.42); caule('curva',.75,1.0,aux=lambda c,u:.92*(.5+.5*u) if c<0 else .10)
    bloco(te_,-1.72,1.0,3.6,1.3)
    estudio((.4,-15,1.0),(.3,0,0),60); luz((6,-5,4),(.8,0,1),420,(1,.86,.55),2.5); luz((0,-7,1),(0,0,0),150,(1,.97,.9),4); rende('fototropismo',1300,1060,pecas=G)
elif q=='etileno':
    F=[('f0','#3f7a28','#a4d468'),('f1','#8a8a30','#ecd47c'),('f2','#c85a1c','#ffc05c'),('f3','#a81410','#ff6a44')]; ca=T('ca','#3f6a24','#94c85c',4,rel=.5); C=T('C','#2a2c34','#6a6e7c',4,verniz=1); H=T('H','#c8ccd4','#ffffff',4,verniz=1); po=[T('p%d'%i,a,b,3,sss=.5,verniz=1) for i,(a,b) in enumerate((('#8ab44c','#e0f4b0'),('#d8c060','#fff4b8'),('#e0803c','#ffd8a0'),('#c82c1c','#ff9470')))]; sm=T('sm','#c8a860','#fff4cc',4); ge=T('ge','#c8541c','#ffc070',3,verniz=1)
    for i,(n,a,b) in enumerate(F):
        m=T(n,a,b,1.6,rel=.12,verniz=1,rug=.16); cx=-4.2+i*2.8
        with grupo(G,n):
            def f(X,Y,Z): X=X-cx; a_=np.arctan2(Y,X); r=np.hypot(X,Y); return (1-np.sqrt((r/(1.22+.045*np.cos(a_*6)))**2+(Z/1.06)**2))*1.1-.30*np.exp(-(r**2)*4)*(Z>0)
            if i<3: implicito(f,(cx-1.4,-1.4,-1.2),(cx+1.4,1.4,1.2),.04,m,1)
            else:   # o maduro, aberto: polpa, lojas e sementes
                loj=lambda X,Y,Z:__import__('functools').reduce(np.maximum,[elip(X,Y,Z,(cx+s*.56,.0,-.02),(.36,.6,.66)) for s in(-1,1)]); implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=f(X,Y,Z)),.05-k),Y+.02),(cx-1.4,-.1,-1.2),(cx+1.4,1.4,1.2),.034,m,1); implicito(lambda X,Y,Z:np.minimum(np.minimum(f(X,Y,Z)-.05,-loj(X,Y,Z)),Y+.0),(cx-1.4,-.1,-1.2),(cx+1.4,1.4,1.2),.034,po[3],1); implicito(lambda X,Y,Z:np.minimum(loj(X,Y,Z),Y-.14),(cx-1.1,0,-.8),(cx+1.1,.8,.8),.034,ge,1)
                for s in(-1,1):
                    for k in range(9): t=-.5+k*.125; bola(.085,(cx+s*(.56+.17*math.cos(k*2.6)),.08,t),sm,(1,.5,1.3),.05,sub=3)
            for k in range(6): a_=6.283*k/6+.3; (tubo(curva([(cx+math.cos(a_)*.08,math.sin(a_)*.08,.86),(cx+math.cos(a_)*.42,math.sin(a_)*.40,1.10),(cx+math.cos(a_)*.80,math.sin(a_)*.72,1.02)],4),.085,ca,4,[1.2-.12*j for j in range(9)]) if i<3 or math.sin(a_)>-.2 else None)
            tubo(curva([(cx,.02,.80),(cx+.02,.02,1.15),(cx-.12,.02,1.50)],4),.085,ca,6)
    with grupo(G,'gas'):
        for x,z,a in((2.75,1.75,.3),(1.35,2.05,-.4),(.1,1.72,.7),(-1.35,2.1,.1),(-2.75,1.75,-.5),(2.85,-1.45,.5),(.05,-1.55,-.3)):
            d=V((math.cos(a),0,math.sin(a))); n=V((-d.z,0,d.x)); c=V((x,-.4,z)); [bola(.15,c+d*s*.13,C,sub=4) for s in(-1,1)]; [bola(.10,c+d*s*.27+n*w*.17,H,sub=3) for s in(-1,1) for w in(-1,1)]
    estudio((.4,-17,2.6),(0,0,.2),60); luz((0,-7,2),(0,0,0),230,(1,.96,.9),5); rende('etileno-frutos',1480,560,pecas=G)
