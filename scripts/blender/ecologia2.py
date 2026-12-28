from cenas import *; import sys
q=sys.argv[-1]; limpa(); G={}; S=solos(); F=verdes(); AT=atomos(); mt=T('mt','#5a3a22','#b48458',4,rel=.9,sss=.05,verniz=.1,fino=18); ri=T('ri','#9a7448','#ecd4a8',4); pr=T('pr','#08080c','#24242c',4,verniz=1); br=T('br','#d8d4cc','#ffffff',3,rel=.2); plano=lambda X,Y:0*X
def ondas(a,b=.0): return lambda X,Y:a*np.sin(X*1.1+b)+a*.5*np.cos(Y*1.7+X*.6)
def cap(h=.34): return [tufo([F[0],F[1]],12,h,.6),tufo([F[1],F[2]],10,h*.8,.8)]
def rm(): return [ramo(F[0]),ramo(F[1]),ramo(F[2])]
def lebre(p,e,m,mb,vira=1,rot=0,sent=False):
    p=V(p); s=vira
    if sent: P=[('e',(.12,0,.34),(.34,.24,.32)),('c',(.0,0,.42),(-.16,0,.86),.23,.15),('e',(-.24,0,1.02),(.19,.13,.145)),('c',(-.34,0,.98),(-.44,0,.95),.085,.06),('c',(-.15,-.06,1.10),(-.03,-.09,1.55),.045,.055),('c',(-.15,.06,1.10),(-.05,.10,1.52),.045,.055),('c',(-.17,-.12,.62),(-.24,-.12,.06),.07,.05),('c',(-.14,.12,.62),(-.20,.12,.06),.07,.05),('e',(.18,-.18,.20),(.24,.10,.18)),('c',(.12,-.20,.06),(-.12,-.20,.05),.06,.05),('e',(.18,.18,.20),(.24,.10,.18))]; ol=(-.32,-.115,1.05); na=(-.50,0,.96); ra=(.46,0,.30)
    else: P=[('e',(.18,0,.42),(.42,.24,.30)),('c',(.0,0,.44),(-.34,0,.58),.22,.15),('e',(-.50,0,.72),(.19,.13,.145)),('c',(-.60,0,.68),(-.70,0,.65),.085,.06),('c',(-.42,-.06,.80),(-.12,-.10,1.12),.045,.055),('c',(-.42,.06,.80),(-.16,.10,1.12),.045,.055),('c',(-.30,-.12,.42),(-.55,-.12,.12),.07,.05),('c',(-.24,.12,.42),(-.44,.12,.08),.07,.05),('e',(.34,-.17,.32),(.26,.11,.22)),('c',(.44,-.20,.16),(.70,-.20,.05),.07,.05),('c',(.44,.18,.16),(.66,.18,.05),.07,.05)]; ol=(-.58,-.115,.75); na=(-.76,0,.66); ra=(.60,0,.52)
    bicho(P,p,e,m,.07,.024,s); f=lambda c:p+V((c[0]*s,c[1],c[2]))*e; olho(f(ol),.030*e,pr,br); bola(.030*e,f(na),pr,sub=2); bola(.10*e,f(ra),mb,ondula=.15,sub=3)
def raposa(p,e,m,mb,mp,vira=1):
    p=V(p); s=vira; bicho([('e',(.05,0,.62),(.58,.20,.22)),('c',(-.38,0,.66),(-.72,0,.80),.18,.13),('e',(-.86,0,.86),(.19,.145,.14)),('c',(-.96,0,.82),(-1.20,0,.76),.085,.04),('c',(-.80,-.09,.96),(-.76,-.11,1.18),.075,.015),('c',(-.80,.09,.96),(-.76,.11,1.18),.075,.015),('c',(-.36,-.10,.56),(-.52,-.10,.30),.10,.05),('c',(-.26,.10,.56),(-.18,.10,.28),.10,.05),('c',(.46,-.10,.58),(.34,-.11,.30),.14,.055),('c',(.50,.10,.58),(.68,.11,.32),.14,.055),('c',(.58,0,.66),(.98,0,.60),.08,.15),('c',(.98,0,.60),(1.32,0,.62),.15,.13)],p,e,m,.07,.024,s)
    f=lambda c:p+V((c[0]*s,c[1],c[2]))*e; bicho([('c',(-.52,-.10,.30),(-.66,-.10,.03),.050,.045),('c',(-.18,.10,.28),(-.06,.10,.03),.050,.045),('c',(.34,-.11,.30),(.24,-.11,.03),.055,.045),('c',(.68,.11,.32),(.84,.11,.04),.055,.045)],p,e,mp,.03,.022,s); bicho([('c',(1.32,0,.62),(1.62,0,.68),.13,.03),('c',(-.62,-.03,.62),(-.40,-.02,.50),.12,.12),('c',(-.98,-.03,.77),(-1.16,-.01,.73),.06,.035)],p,e,mb,.04,.022,s); olho(f((-.95,-.125,.90)),.026*e,pr,br); bola(.042*e,f((-1.24,0,.77)),pr,sub=3)
def opuntia(p,m,es,n=9,e=1,sem=0,fr=None):
    Q=random.Random(sem); p=V(p); L=[(p+V((0,0,.28*e)),0,.30*e)]
    for k in range(n):
        if k:
            c,a,r=L[(k-1)//2]; s=1 if k%2 else -1; a2=a+s*Q.uniform(.35,.75); r2=r*Q.uniform(.80,.95); c2=c+V((math.sin(a)*r,Q.uniform(-.05,.05),math.cos(a)*r))*.80+V((math.sin(a2),0,math.cos(a2)))*r2*.95; L.append((c2,a2,r2))
        c,a,r=L[k]; o=bola(r,c,m,(.80,.24,1.08),.03,sub=4,semente=k); o.rotation_euler=(0,a,Q.uniform(-.3,.3)); bpy.context.view_layer.update(); M=o.matrix_world.copy()
        for i in range(-2,3):
            for j in range(-3,4):
                u=(i+.5*(j%2))*.24; w=j*.27
                if (u/.8)**2+(w/1.08)**2>.85: continue
                y=-.24*(1-(u/.8)**2-(w/1.08)**2)**.5; g=M@(V((u,y,w))*r); [tubo([g,g+(M.to_3x3()@V((R.uniform(-.5,.5),-1,R.uniform(-.5,.5)))).normalized()*.10*e],.006*e,es,1,[1,.3]) for _ in range(3)]
        if fr and k>n//2: bola(.075*e,c+V((math.sin(a),0,math.cos(a)))*r*1.12,fr,(.8,.8,1.2),sub=3)
    return L
if q=='campo':
    ga=T('ga','#6a8a24','#d4e878',4,verniz=.7); gb=T('gb','#8a6a24','#e8c870',4,verniz=.6); ra=T('ra','#3f7a24','#a8dc58',3,verniz=1,rug=.25); rb=T('rb','#d8c890','#fffbe0',4,verniz=1); fu=T('fu','#c8481c','#ffa868',4); cr=T('cr','#d8c8a8','#fffaf0',4)
    t=ondas(.04); terreno(3.6,1.1,[(.13,S['rv']),(.30,S['hu']),(1.2,S['te']),(1.75,S['ar'])],t); C=cap(.42); gramado(C,t,3.45,1.03,330,onde=lambda x,y:y>-.35 or abs(x)>3 or R.random()<.35)
    alt=[tufo([F[1],F[0]],9,1.5,.35),tufo([F[0],F[2]],9,1.25,.4)]
    with grupo(G,'capim'): [copia(alt[k%2],(x,y,0),(0,0,k*1.3),e) for k,(x,y,e) in enumerate(((-2.8,.1,1.25),(-2.35,.3,1.4),(-1.85,.15,1.3),(-1.45,.4,1.15),(-2.6,.5,1.35),(-.6,.6,1.1),(.3,.7,1.15),(2.9,.5,1.2),(3.2,.2,1.0),(1.9,.7,1.0)))]
    def gafa(p,e,m,vira=1,rot=0):
        a=set(bpy.context.scene.collection.all_objects); p0=V((0,0,0)); f=lambda x,y,z:V((x,y,z)); L=[]
        L.append(bicho([('c',(.0,0,.0),(.95,0,.04),.13,.05),('e',(-.12,0,.05),(.20,.13,.17)),('e',(-.38,0,.03),(.13,.11,.17))],(0,0,0),1,m,.05,.022,1,.006)); L[-1].location=(0,0,0)
        for s in(-1,1):
            tubo([f(.02,s*.13,.02),f(.38,s*.19,.44),f(.42,s*.19,.46)],.055,m,5,[1.4,.7,.6]); tubo([f(.42,s*.19,.46),f(.60,s*.20,.02),f(.68,s*.2,-.30)],.024,gb,3); tubo([f(.68,s*.2,-.30),f(.80,s*.2,-.32)],.02,gb,3)
            for x0,dx in((-.22,-.22),(-.05,.10)): tubo([f(x0,s*.10,-.05),f(x0+dx*.7,s*.22,.04),f(x0+dx,s*.24,-.32)],.022,gb,3)
            tubo(curva([f(-.44,s*.05,.16),f(-.66,s*.09,.38),f(-.98,s*.12,.46)],4),.011,gb,2,[1.3-.1*i for i in range(9)]); bola(.05,f(-.42,s*.10,.09),pr,(.8,.6,1.2),sub=3)
        w=lamina(([(-.12,-.10,.17),(.25,-.13,.17),(.75,-.09,.12),(1.12,-.03,.09),(1.0,-.05,.0),(.45,-.14,.0),(-.05,-.13,.04)],[tuple(range(7))]),gb,esp=.02); N=[o for o in bpy.context.scene.collection.all_objects if o not in a]; o=junta(N); return copia(o,p,(0,rot,0 if vira>0 else math.pi),e)
    with grupo(G,'gafanhotos'): gafa((-1.25,-.65,.80),.86,ga,-1,-.55); gafa((-.35,-.75,.36),.86,ga,-1); gafa((.15,-.1,1.15),.72,ga,1,.35); tubo(curva([(-1.55,-.55,0),(-1.35,-.6,.6),(-.7,-.6,1.25)],6),.028,F[1],3); tubo(curva([(.35,.0,0),(.25,-.02,.6),(-.15,0,1.45)],6),.025,F[0],3)
    with grupo(G,'ra'):
        p=V((1.55,-.55,.05)); bicho([('e',(.12,0,.32),(.50,.34,.27)),('c',(-.10,0,.38),(-.42,0,.50),.27,.19),('e',(-.48,0,.47),(.24,.27,.15)),('e',(-.42,-.17,.64),(.10,.09,.10)),('e',(-.42,.17,.64),(.10,.09,.10)),('c',(-.22,-.27,.26),(-.30,-.38,.02),.08,.05),('c',(-.22,.27,.26),(-.30,.38,.02),.08,.05),('c',(.45,-.28,.26),(.02,-.44,.20),.15,.10),('c',(.02,-.44,.20),(.42,-.46,.04),.09,.05),('c',(.42,-.46,.04),(.08,-.55,.02),.05,.05),('c',(.45,.28,.26),(.10,.44,.2),.15,.10)],p,1.15,ra,.07); [olho(p+V((-.44,s*.225,.65))*1.15,.065,pr,br) for s in(-1,1)]; bicho([('e',(-.42,-.02,.36),(.26,.24,.10)),('e',(-.12,-.10,.22),(.30,.22,.16))],p+V((0,-.03,0)),1.15,rb,.08); tubo(curva([p+V((-.86,-.05,.50)),p+V((-.66,-.29,.51)),p+V((-.40,-.34,.55))],5),.014,pr,2); [bola(.06,p+V((x,-.30+.05*k%.1,z)),F[2],(1,.4,.8),sub=2) for k,(x,z) in enumerate(((.1,.52),(.35,.50),(.22,.38),(.5,.36)))]
    with grupo(G,'fungos'):
        for x,h,r in((2.55,.34,.15),(2.8,.48,.19),(3.08,.30,.13)): tubo([(x,-.75,0),(x+.02,-.78,h)],.045,cr,4); bola(r,(x+.02,-.78,h),fu,(1,1,.6),.04,sub=4)
        for k in range(24): x=2.35+k*.04; P=[V((x,-1.12,-.03))]; [P.append(P[-1]+V((R.uniform(-.12,.12),0,-R.uniform(.05,.14)))) for _ in range(7)]; tubo(P,.012,cr,2)
        fo=T('fo','#8a4a1c','#dc9450',4); H=ramo(fo,3,.26,.08); [copia(H,(R.uniform(.6,3.3),R.uniform(-1.0,-.6),.03),(R.uniform(-1.2,1.2),R.uniform(-1.2,1.2),k),1) for k in range(15)]
    raizes(-2.3,-1.12,-.05,9,1.0,ri,.028,.8); raizes(.2,-1.12,-.05,6,.7,ri,.02,.6); pedras(14,3.3,-1.1,-1.6,-1.0,S['ro'])
    estudio((.8,-15,2.6),(0,0,.4),60); luz((0,-8,2),(0,0,.3),260,(1,.96,.88),5); rende('campo-niveis',1300,860,pecas=G)
elif q in('lebres','raposa'):
    pl=T('pl','#8a6844','#d8b88c',5,rel=.8); pb=T('pb','#d8d0c4','#ffffff',5,rel=.8); t=ondas(.09); terreno(3.7,1.3,[(.13,S['rv']),(.28,S['hu']),(.95,S['te']),(1.45,S['ar'])],t); C=cap(.26); H=lambda x,y:float(t(np.array(x),np.array(y)))
    if q=='lebres':
        ex=lambda x,y:all(math.hypot(x-a,(y-b)*1.2)>.42 for a,b in((-2.7,-.6),(-1.5,-.7),(-.4,-.6),(.75,-.7),(1.9,-.6),(3.0,-.6))); gramado(C,t,3.5,1.2,460,onde=ex)
        for i,(x,y,s,v,g) in enumerate(((-2.65,-.55,1,1,'a'),(-1.5,-.70,0,1,'a'),(-.25,-.60,1,-1,'b'),(.85,-.75,0,1,'b'),(1.95,-.55,1,1,'c'),(3.0,-.70,0,-1,'c'),(-2.05,.45,0,-1,'c'),(-.85,.55,1,1,'c'),(.35,.5,0,1,'c'),(1.45,.55,1,-1,'c'),(2.6,.5,1,1,'c'))):
            with grupo(G,g): lebre((x,y,H(x,y)),.86 if y<0 else .80,pl,pb,v,0,bool(s))
        estudio((.8,-15,3.4),(0,0,.2),60); luz((0,-8,2),(0,0,.3),260,(1,.95,.86),5); rende('lebres-campo',1300,760,pecas=G)
    else:
        ro=T('rp','#b84c14','#ffa04c',5,rel=.8); pt=T('pt','#24160f','#5a3c2c',5,rel=.7); gramado(C,t,3.6,1.24,520)
        with grupo(G,'raposa'): raposa((1.75,-.55,H(1.75,-.55)),1.22,ro,pb,pt,1)
        with grupo(G,'lebres'): lebre((-1.05,-.6,H(-1,-.6)+.10),1.0,pl,pb,1); lebre((-2.65,-.35,H(-2.6,-.3)+.16),.92,pl,pb,1); lebre((-1.9,.65,H(-1.9,.65)+.05),.82,pl,pb,1)
        raizes(-2,-1.32,-.05,7,.6,ri,.02,.8); raizes(1.6,-1.32,-.05,7,.6,ri,.02,.8)
        estudio((.8,-15,2.8),(0,0,.3),60); luz((0,-8,2),(0,0,.3),260,(1,.95,.86),5); rende('raposa-lebres',1300,760,pecas=G)
elif q=='cactos':
    ct=T('ct','#3f7a4a','#a8dc98',4,verniz=.5); es=T('es','#c8b890','#fffbe8',4); fr=T('fr','#a81c4a','#ff7a90',4,verniz=.8); t=ondas(.06); terreno(3.7,1.2,[(.12,S['rv']),(.22,S['hu']),(1.0,S['te']),(1.6,S['ar'])],t); C=cap(.30); fl=T('fl','#c8a01c','#fff090',4)
    with grupo(G,'nativa'):
        gramado(C,t,1.25,1.1,260,2.35); [bola(.07,(R.uniform(1.3,3.5),R.uniform(-1,.6),R.uniform(.28,.42)),fl,(1,1,.6),.2,sub=2) for _ in range(20)]; B=rm(); arvore((2.75,.45,0),.85,mt,F,B,.55,4,90,4,.055,.8)
    with grupo(G,'cactos'):
        for i,(x,y,n,e) in enumerate(((-3.0,.4,9,1.0),(-2.0,.55,11,1.1),(-.9,.5,10,1.05),(.2,.5,8,.85),(-2.65,-.55,9,.85),(-1.5,-.6,11,.9),(-.3,-.6,8,.8),(.75,-.55,5,.6))): opuntia((x,y,0),ct,es,n,e,i,fr)
    raizes(-1.5,-1.22,-.05,12,.75,ri,.03,1.7); raizes(2.6,-1.22,-.05,5,.8,ri,.025,.5)
    estudio((.8,-15,3.0),(0,0,.5),60); luz((0,-8,2),(0,0,.5),260,(1,.95,.86),5); rende('cactos-invasores',1300,860,pecas=G)
elif q=='cochonilha':
    ct=T('ct','#3f7a4a','#a8dc98',2.2,verniz=.6,rel=.3); es=T('es','#c8b890','#fffbe8',4); ce=T('ce','#d8d8e0','#ffffff',5,rel=.9,sss=.6); co=T('co','#7a1430','#e85a7a',4,rel=.5,verniz=.6); pe_=T('pe','#4a1420','#a84a5c',4); mu=T('mu','#a88c54','#e4cc90',3,rel=.6); po=T('po','#7ab068','#dcf4c0',3,sss=.5)
    f=lambda X,Y,Z:elip(X,Y,Z,(0,.6,0),(3.2,1.0,2.4))+.05*ruido3(X,Y,Z,.8,2); implicito(lambda X,Y,Z:np.minimum(f(X,Y,Z),np.maximum(Z+1.05+.05*np.sin(X*3),Y-.55)),(-3.4,-.6,-2.6),(3.4,1.8,2.6),.05,ct,2); implicito(lambda X,Y,Z:np.minimum(f(X,Y,Z)-.10,np.minimum(-1.10-Z,Y-.50)),(-3.4,.3,-2.6),(3.4,1.8,-.9),.05,po,1); S_=lambda x,z:.6-1.0*max(0,1-(x/3.2)**2-(z/2.4)**2)**.5
    for i in range(-3,4):
        for j in range(0,5):
            x=i*.85+.42*(j%2); z=-.7+j*.62
            if (x/3.2)**2+(z/2.4)**2>.82: continue
            y=S_(x,z); bola(.075,(x,y,z),es,(1,.6,1),.2,sub=3); [tubo([(x,y,z),(x+R.uniform(-.2,.2),y-.32,z+R.uniform(-.1,.25)),(x+R.uniform(-.35,.35),y-.62,z+R.uniform(-.1,.4))],.018,es,2,[1.2,.8,.15]) for _ in range(4)]
    def coch(x,z,e,a,nu=False):
        p=V((x,S_(x,z)-.12*e,z)); o=bola(.34*e,p,co,(1.3,.72,.95),.02,sub=5); o.rotation_euler=(0,-a,0); d=V((math.cos(a),0,math.sin(a))); n=V((-d.z,0,d.x))
        for k in range(-3,4): c=p+d*k*.105*e; h=.32*e*(1-(k/4.1)**2)**.5; tubo([c+n*h*math.sin(b)+V((0,-.245*e*math.cos(b)*(1-(k/4.1)**2)**.5,0)) for b in np.linspace(-1.45,1.45,9)],.022*e,pe_ if nu else ce,3)
        for s in(-1,1): 
            for k in(-.5,-.15,.2): tubo([p+d*k*.4*e+n*s*.26*e,p+d*(k-.10)*.6*e+n*s*.46*e+V((0,-.02,0)),p+d*(k-.2)*.6*e+n*s*.55*e+V((0,.08,0))],.022*e,pe_,3)
            tubo([p-d*.38*e+n*s*.08*e,p-d*.60*e+n*s*.16*e+V((0,-.05,0))],.018*e,pe_,2)
        if not nu:
            for k in range(46): b=R.uniform(-1.4,1.4); u=R.uniform(-.38,.40)*e; q_=p+d*u+n*.33*e*math.sin(b)*.9+V((0,-.25*e*math.cos(b),0)); bola(R.uniform(.03,.065)*e,q_,ce,(1.2,.8,1),.4,3,sub=2,semente=k%7)
            for k in range(12): b=k*.52; g=d*math.cos(b)*.44*e+n*math.sin(b)*.34*e; tubo([p+g,p+g*1.35+V((0,-.06,0)),p+g*1.6+V((0,.05,0))],.016*e,ce,2,[1.3,.9,.3])
    with grupo(G,'colonia'): [coch(x,z,e,a,nu) for x,z,e,a,nu in((-1.55,.75,1.1,.4,False),(-.55,.15,1.35,-.3,True),(.55,1.05,1.05,.9,False),(1.35,.25,1.25,.2,False),(-1.7,-.35,.95,-.6,False),(.45,-.55,.9,.5,False),(-.35,1.5,.8,0,False),(2.05,-.45,.75,1.1,True))]
    with grupo(G,'estilete'): p=V((-.55,S_(-.55,.15),.15)); tubo(curva([V((-1.0,-.50,.28)),V((-1.08,-.40,-.4)),V((-1.02,.35,-1.0)),V((-.95,.42,-1.45))],6),.022,pe_,3); 
    for k in range(60):
        x=R.uniform(-2.2,2.2); z=R.uniform(-1.95,-1.2)
        if (x/3.0)**2+(z/2.25)**2<.9: bola(R.uniform(.10,.17),(x,.50,z),po,(1.1,.6,.9),.08,sub=3,semente=k%6)
    estudio((.4,-14,1.6),(0,0,0),60); luz((0,-7,1),(0,0,0),210,(1,.96,.9),4); rende('cochonilhas-cacto',1240,960,pecas=G)
elif q in('inversao','chuva'):
    c_=q=='chuva'; t=lambda X,Y:1.55*np.exp(-((X+3.0)/1.15)**2)+1.75*np.exp(-((X-3.1)/1.15)**2)+.10*np.sin(X*2+Y*2)*(np.abs(X)>1.4); terreno(3.7,1.3,[(.25,S['rv']),(1.0,S['te']),(1.7,S['ro'])],t,passo=.055); B=rm(); H=lambda x,y:float(t(np.array(x),np.array(y)))
    pin=[T('pi','#1f5a34','#6ab478',4),T('pk','#2f6a3c','#80c488',4)]; mor=[T('mo','#7a5a34','#c8a06c',4),T('mp','#8a7a4c','#d4c488',4)]
    def pinh(x,y,h,mm,seco=False):
        z=H(x,y); tubo([(x,y,z-.05),(x,y,z+h)],.035*h,mt,4,[1.3,.4])
        for k in range(6): 
            if seco and k%2: continue
            r=.34*h*(1-k/6.6); zz=z+h*(.22+.13*k)
            for j in range(11): a=j*.571+k; d=V((math.cos(a),math.sin(a),0)); tubo([V((x,y,zz+.09*h)),V((x,y,zz+.03*h))+d*r*.6,V((x,y,zz-.06*h))+d*r],.036*h*(.5 if seco else 1),mm,3,[1.1,1.1,.25])
    pa=[T('h%d'%i,a,b,3,rel=.5,sss=.1) for i,(a,b) in enumerate((('#d8b088','#fff0dc'),('#c87a5a','#ffc8a8'),('#a8b8c4','#ecf6ff'),('#d8c060','#fff4bc')))]; ja=T('ja','#24384a','#6a94b4',3,verniz=1); ti=T('ti','#8a3a24','#d88a60',4,rel=.6,veio=('#5a2416',5,.05))
    with grupo(G,'cidade'):
        for i,(x,y,w,h) in enumerate(((-1.15,.3,.40,.75),(-.65,.5,.42,1.15),(-.12,.4,.40,.90),(.42,.5,.40,1.30),(.95,.35,.40,.80),(-.9,-.55,.36,.42),(-.35,-.6,.36,.55),(.65,-.55,.38,.48))):
            o=cubo((w,w,h),(x,y,H(x,y)+h/2)); o.data.materials.append(pa[i%4]); b=o.modifiers.new('b','BEVEL'); b.width=.018; b.segments=2
            for r in range(int(h/.16)-1):
                for c in(-1,0,1): cubo((.07,.015,.08),(x+c*w*.28,y-w/2-.005,H(x,y)+.16+r*.16)).data.materials.append(ja)
        for x,h in((.12,1.05),(.30,.9)): tubo([(x,-.62,0),(x,-.62,h*.6),(x,-.62,h)],.06,ti,6,[1.5,1.05,.95])
    if not c_:
        [pinh(x,y,h,pin[k%2]) for k,(x,y,h) in enumerate([(s*R.uniform(2.0,3.5),R.uniform(-1.1,.9),R.uniform(.45,.7)) for s in(-1,1) for _ in range(17)])]
        sm=T('sm','#7a6a54','#c8b498',2.2,rel=.6,sss=.4); qu=T('qu','#e07a3a','#ffd8a0',2,rel=.25,sss=.6); fr=T('fr','#5a90c0','#cce8fc',2,rel=.25,sss=.6)
        with grupo(G,'fumaca'): [fumo((x,y,z),w,sm,i,.36) for i,(x,y,z,w) in enumerate(((-.95,.0,1.35,.62),(.05,-.1,1.55,.72),(1.0,.05,1.38,.60),(.35,-.6,1.28,.42)))]
        with grupo(G,'quente'): implicito(lambda X,Y,Z:np.minimum(np.minimum(3.2-np.abs(X)+.15*ruido3(X,Y,Z,1.4,3),.8-np.abs(Y)),.19-np.abs(Z-2.15-.10*np.sin(X*1.7))+.05*ruido3(X,Y,Z,1.8,4)),(-3.5,-1,1.7),(3.5,1,2.6),.045,qu,2)
        with grupo(G,'frio'): implicito(lambda X,Y,Z:np.minimum(np.minimum(3.0-np.abs(X)+.15*ruido3(X,Y,Z,1.4,6),.7-np.abs(Y)),.14-np.abs(Z-2.85-.10*np.sin(X*1.7+1))+.05*ruido3(X,Y,Z,1.8,7)),(-3.3,-1,2.4),(3.3,1,3.3),.045,fr,2)
        estudio((.8,-16,2.6),(0,0,.7),60); luz((0,-8,2),(0,0,.7),280,(1,.95,.88),5); rende('vale-inversao',1300,960,pecas=G)
    else:
        for k in range(15): x=-R.uniform(2.0,3.5); y=R.uniform(-1.1,.9); pinh(x,y,R.uniform(.45,.7),pin[k%2])
        with grupo(G,'mata'): [pinh(x,y,h,mor[k%2],True) for k,(x,y,h) in enumerate([(R.uniform(2.0,3.5),R.uniform(-1.1,.9),R.uniform(.5,.8)) for _ in range(17)])]
        nv=T('nv','#5a6070','#b8bccc',2.5,rel=.4,sss=.5); sm=T('sm','#8a7a64','#d4c4a8',2.2,rel=.6,sss=.4); go=T('go','#a8a01c','#f8f47c',3,rel=.05,verniz=1,rug=.1); lg=T('lg','#4a8a94','#b8ecec',2,rel=.15,verniz=1,rug=.1)
        with grupo(G,'fumaca'): [fumo((.32+k*.40,-.4,1.2+k*.44),.20+.09*k,sm,k,.8) for k in range(4)]
        with grupo(G,'nuvem'): nuvem((2.5,.0,3.45),1.0,nv,3,.42)
        with grupo(G,'chuva'): [bola(.034,(R.uniform(1.75,3.45),R.uniform(-1.1,.5),R.uniform(2.15,3.1)),go,(.8,.8,2.3),sub=2) for _ in range(54)]
        estudio((.8,-16,2.6),(0,0,.9),60); luz((0,-8,2),(0,0,.9),280,(1,.95,.88),5); rende('chuva-acida',1300,1020,pecas=G)
elif q=='estufa':
    oc=T('oc','#0f4a80','#4aa8d8',2,rel=.12,sss=.2,verniz=1,rug=.18); co=T('co','#4a7a2c','#c4c070',3,rel=.9,sss=.1,fino=24); ge=T('ge','#d8e4ec','#ffffff',3,rel=.4,sss=.5); nv=T('nv','#d8dce4','#ffffff',3,rel=.4,sss=.6); at=T('at','#e09a50','#fff0d0',2,rel=.15,sss=.7); ma=T('ma','#a8240c','#ff8a30',3,rel=.6,verniz=.5); nu=T('nu','#d88a1c','#fff094',3,rel=.4,verniz=.6)
    r=1.85; n3=lambda X,Y,Z:ruido3(X,Y,Z,.62,11,4); esf=lambda X,Y,Z:np.sqrt(X*X+Y*Y+Z*Z); cu=lambda X,Y,Z:np.maximum(np.maximum(-X-.0,Y+.0),Z*-1)   # quarto frontal direito de cima aberto
    B=((-2.2,-2.2,-2.2),(2.2,2.2,2.2)); ab=lambda X,Y,Z:9+0*X
    implicito(lambda X,Y,Z:np.minimum(r-esf(X,Y,Z),ab(X,Y,Z)),*B,.045,oc,2); implicito(lambda X,Y,Z:np.minimum(np.minimum(r+.06*np.clip(n3(X,Y,Z)*4,-1,1)-esf(X,Y,Z),ab(X,Y,Z)-.0),n3(X,Y,Z)-.02),*B,.036,co,1); implicito(lambda X,Y,Z:np.minimum(np.minimum(r+.05-esf(X,Y,Z),np.abs(Z)-1.62+.08*ruido3(X,Y,Z,2,3)),ab(X,Y,Z)),*B,.036,ge,1)
    with grupo(G,'nuvens'):
        for k,v in enumerate(esfera_pts(26,1)):
            if v.y<.3 and True: L=bola(.20,v*(r+.10),nv,(1.6,.7,.45),.30,2,sub=4,semente=k); L.rotation_euler=v.to_track_quat('Z','Y').to_euler(); L.scale=(1,.8,.35)
    with grupo(G,'atmosfera'): implicito(lambda X,Y,Z:np.minimum(np.minimum((e:=esf(X,Y,Z))-2.50,2.64-e),.30-np.abs(Y)),(-2.8,-.4,-2.8),(2.8,.4,2.8),.045,at,2)
    with grupo(G,'gases'): [mol('co2',V((math.cos(a),0,math.sin(a)))*2.20+V((0,-.30,0)),AT,.82,a+1.57) for a in(.25,.75,1.25,1.8,2.35,2.9,3.5,4.1,4.75,5.4,5.95)]
    estudio((.6,-14,1.6),(0,0,0),60); luz((-7,-6,3),(0,0,0),420,(1,.92,.75),3); rende('terra-estufa',1080,1080,pecas=G)
elif q=='oleo':
    pet=T('pet','#0c0a08','#3a2c18',2,rel=.08,sss=0,verniz=1,rug=.06); gr=[T('g0','#8a6038','#dcb07c',3,rel=.9,sss=.08,fino=18,verniz=.1),T('g1','#a89478','#ecdcc0',3,rel=.8,sss=.08,fino=18,verniz=.15),T('g2','#6a4426','#b48452',3,rel=.9,sss=.08,fino=18,verniz=.1)]; ba=[T('b0','#2f8a4a','#a4f0a8',4,sss=.5,verniz=.9),T('b1','#1f8a8a','#94ecec',4,sss=.5,verniz=.9)]; fl=T('fl','#7ab884','#e4ffe4',4)
    pos=[]
    for t in range(5000):
        r=R.uniform(.30,.70) if t<2000 else R.uniform(.14,.30); x=R.uniform(-3.6,3.6); z=R.uniform(-2.3,2.0)
        if all(math.hypot(x-a,z-b)>(r+c)*1.02+.04 for a,b,c in pos) and abs(x)+r<3.7 and -2.4<z-r and z+r<2.1+.1*math.sin(x*2): pos.append((x,z,r))
    for i,(x,z,r) in enumerate(pos): bola(r,(x,.35,z),gr[i%3],(1.05,1,.95),.17,1.4,sub=5 if r>.3 else 4,semente=i%13)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(np.minimum(3.6-np.abs(X),Y-.42),1.0-Y),np.minimum(Z+2.35,1.95-Z)+.08*ruido3(X,Y,Z,1.6,2)),(-3.8,.3,-2.6),(3.8,1.1,2.2),.06,gr[2],1)
    with grupo(G,'oleo'): implicito(lambda X,Y,Z:np.minimum(np.minimum(.30+.30*ruido3(X,Y*0,Z,.75,8)+.30-np.hypot((X+.5)*.30,(Z-.5)*.42)*1.0,Y+.02+.05*ruido3(X,Y,Z,2,3)),.7-Y),(-3.2,-.2,-2.2),(2.6,.8,2.2),.045,pet,2); [bola(r,(x,-.05,z),pet,(1,.7,1),.05,sub=4) for x,z,r in((1.9,-.9,.17),(2.3,.2,.13),(1.5,-1.5,.12),(-2.6,-1.4,.15),(.6,-1.75,.10))]
    with grupo(G,'bacterias'):
        us=[]
        for t in range(3000):
            x=R.uniform(-3.2,3.2); z=R.uniform(-2.0,1.9); d=.60+.30*float(ruido3(np.array([x]),np.array([0.]),np.array([z]),.75,8)[0])-math.hypot((x+.5)*.30,(z-.5)*.42)
            if -.10<d<.12 and all(math.hypot(x-a,z-b)>.36 for a,b in us):
                us.append((x,z)); k=len(us); a=R.uniform(0,3.1); o=bola(.12,(x,-.22,z),ba[k%2],(1.9,.95,.95),.05,sub=4,semente=k%5); o.rotation_euler=(0,-a,0); e=V((math.cos(a),0,math.sin(a))); c=V((x,-.22,z)); [tubo([c+e*.21,c+e*.34+V((.03,-.03,s*.06)),c+e*.48+V((-.02,0,s*.02)),c+e*.62+V((.03,-.02,s*.09))],.011,fl,2,[1.2,.9,.7,.3]) for s in(-1,1)]
                if k>32: break
    with grupo(G,'gas'): [mol('co2',(x,-.3,z),AT,.95,a) for x,z,a in((-2.1,2.55,.3),(-.8,2.9,-.4),(.7,2.6,.5),(2.0,2.85,-.1))]
    estudio((.4,-15,1.0),(0,0,0),60); luz((0,-7,1),(0,0,0),230,(1,.96,.9),4); rende('solo-petroleo',1240,1000,pecas=G)
