from cenas import *; import sys
q=sys.argv[-1]; limpa(); G={}; S=solos(); F=verdes(); AT=atomos(); mt=T('mt','#5a3a22','#b48458',4,rel=.9,sss=.05,verniz=.1,fino=18); ri=T('ri','#9a7448','#ecd4a8',4); pr=T('pr','#08080c','#24242c',4,verniz=1); br=T('br','#d8d4cc','#ffffff',3,rel=.2)
plano=lambda X,Y:0*X
def ondas(a,b=.0): return lambda X,Y:a*np.sin(X*1.1+b)+a*.5*np.cos(Y*1.7+X*.6)
def cap(): return [tufo([F[0],F[1]],12,.34,.6),tufo([F[1],F[2]],10,.28,.8)]
def rm(): return [ramo(F[0]),ramo(F[1]),ramo(F[2])]
if q=='legume':
    no=T('no','#c86a70','#ffc4b8',4,sss=.5); fl=T('fl','#7a3a9a','#d8a4f0',4,sss=.4); va=T('va','#5a9430','#c4ec80',4); t=ondas(.04); terreno(3.1,.95,[(.13,S['rv']),(.42,S['hu']),(1.5,S['te']),(2.75,S['ar'])],t); C=cap(); gramado(C,t,2.95,.88,260)
    P=curva([(0,-.5,-.1),(.06,-.5,.8),(-.05,-.5,1.7),(.04,-.5,2.5)],10); tubo(P,.075,va,6,[1.2-.7*i/30 for i in range(31)])
    for k in range(9):
        p=P[4+k*3]; s=1 if k%2 else -1; b=p+V((s*(.95-.055*k),-.10+.05*(k%3),.30)); tubo([p,p.lerp(b,.5)+V((0,0,.07)),b],.024,va,4)
        for a in(-.75,0,.75):
            d=V((s*math.cos(a),-.12,math.sin(a)+.15)).normalized(); n=V((-d.z,0,d.x)); L=.66-.035*k; vs=[b]
            for u,g in((.2,.62),(.5,1),(.8,.62)): vs+=[b+d*L*u+n*.19*g,b+d*L*u+V((0,.05,0)),b+d*L*u-n*.19*g]
            vs.append(b+d*L); lamina((vs,[(0,1,2),(0,2,3),(1,4,5,2),(2,5,6,3),(4,7,8,5),(5,8,9,6),(7,10,8),(8,10,9)]),F[k%2],esp=.02); tubo([b,b+d*L*.9+V((0,-.02,0))],.010,va,2)
    for k in range(7): p=P[-1]+V((R.uniform(-.14,.14),-.05,-.12+.10*k)); bola(.10,p,fl,(1.1,.8,.8),.12,sub=3,semente=k)
    with grupo(G,'nodulos'):
        for s in(-1,-.62,-.3,.05,.36,.68,1):
            Q=curva([(0,-.92,-.05),(s*.62,-1.0,-.55),(s*1.35,-1.02,-1.05-.35*(1-abs(s))),(s*1.9+.05,-1.0,-1.5-.75*(1-abs(s)))],8); tubo(Q,.060,ri,5,[1.4-1.1*i/24 for i in range(25)])
            for j in range(9+(abs(s)<.4)*2,24,3): p=Q[j]; bola(R.uniform(.085,.15),p+V((R.choice((-1,1))*.09,-.06,-.04)),no,(1.05,.9,.95),.12,sub=4,semente=j); tubo([p,p+V((R.uniform(-.25,.25),-.01,-.18)),p+V((R.uniform(-.35,.35),0,-.38))],.016,ri,2)
    pedras(16,2.9,-.93,-2.5,-1.0,S['ro'])
    with grupo(G,'gas'): [mol('n2',(x,-.5,z),AT,1.15,a) for x,z,a in((-2.2,1.5,.4),(-1.7,2.45,-.5),(1.8,2.3,.7),(2.35,1.25,-.2),(-2.5,.75,1.1))]
    estudio((.8,-15,3.0),(0,0,0),60); luz((0,-7,1),(0,0,-.4),230,(1,.95,.88),4); rende('leguminosa-nodulos',1080,1160,pecas=G)
elif q=='nodulo':
    cx_=T('cx','#c8a070','#fbe8c4',3,sss=.4); ce=[T('c%d'%i,a,b,3,sss=.45) for i,(a,b) in enumerate((('#d8707a','#ffc8c4'),('#c85a68','#f8b0b0'),('#e08a88','#ffdcd4')))]; ba=T('ba','#8a2a4a','#e88aa4',4,verniz=.8); xi=T('xi','#3f6fa8','#a8ccf0',4); fl=T('fl','#c8901c','#ffe08c',4); nu=T('nu','#5a3a8a','#b89ae0',5)
    r_=lambda X,Y,Z:(1-np.sqrt((X/2.25)**2+(Y/1.6)**2+((Z)/2.0)**2))*2+.10*ruido3(X,Y,Z,1.3,3)
    implicito(lambda X,Y,Z:np.minimum(np.minimum((k:=r_(X,Y,Z)),.20-k),Y),(-2.6,-.1,-2.3),(2.6,1.9,2.3),.045,cx_,2); implicito(lambda X,Y,Z:np.minimum(r_(X,Y,Z)-.20,Y-.32),(-2.6,.1,-2.3),(2.6,1.9,2.3),.05,ce[1],1)
    M=[]
    for m in (ba,): b=bola(1,(0,0,0),ba,(.095,.036,.036),.08,sub=3); b.location=(0,0,-50); M.append(b)
    k=0
    for j in range(-5,6):
        for i in range(-6,7):
            x=i*.40+(j%2)*.20; z=j*.355; q_=float(r_(np.array(x),np.array(0.),np.array(z)))
            if q_<.42: continue
            k+=1; infl=k%6!=0; implicito(lambda X,Y,Z:np.minimum(np.minimum((h:=(.205-(np.abs(X-x)**3+np.abs(Y-.2)**3+(np.abs(Z-z)*1.1)**3)**(1/3)+.012*ruido3(X,Y,Z,4,k%9))),.032-h),Y-.06),(x-.26,0,z-.26),(x+.26,.48,z+.26),.021,ce[k%3],1)
            if infl: [copia(M[0],(x+R.uniform(-.115,.115),.10+R.uniform(-.03,.05),z+R.uniform(-.105,.105)),(R.uniform(-.3,.3),R.uniform(0,3.1),R.uniform(-.4,.4)),R.uniform(.7,1.05)) for _ in range(15)]
            else: bola(.075,(x,.08,z),nu,sub=3)
    with grupo(G,'vasos'):
        tubo(curva([(-4.0,.4,-3.0),(-2.6,.4,-2.55),(-.9,.35,-2.35),(1.0,.35,-2.4),(2.8,.4,-2.7),(4.0,.4,-3.1)],8),.42,cx_,8)
        for dz,m,r in((.16,xi,.10),(-.02,xi,.10),(-.20,fl,.08)): tubo(curva([(-4.0,-.02,-3.0+dz),(-2.6,-.05,-2.55+dz),(-.9,-.08,-2.35+dz),(1.0,-.08,-2.4+dz),(2.8,-.05,-2.7+dz),(4.0,-.02,-3.1+dz)],8),r,m,6)
        for s in(-1,1): tubo(curva([(s*.35,-.05,-2.25),(s*1.3,-.05,-1.85),(s*2.03,-.05,-.9),(s*2.12,-.05,.2),(s*1.75,-.05,1.15)],7),.055,xi,5,[1.2-.7*i/28 for i in range(29)])
    with grupo(G,'gas'): [mol('n2',(x,-.3,z),AT,1.1,a) for x,z,a in((-2.7,1.7,.4),(-2.95,.5,-.6),(-1.7,2.45,.1))]; [mol('nh4',(x,-.3,z),AT,1.1,a) for x,z,a in((2.7,1.6,.2),(2.95,.4,-.4),(1.8,2.4,.5))]
    estudio((.4,-14,1.0),(0,0,-.3),60); luz((0,-7,1),(0,0,0),210,(1,.95,.9),4); rende('nodulo-corte',1180,1020,pecas=G)
elif q=='solobact':
    gr=[T('g0','#7a5434','#c89c6c',3,rel=.9,sss=.08,fino=18,verniz=.1),T('g1','#8a7a68','#d8c8b0',3,rel=.8,sss=.08,fino=18,verniz=.15),T('g2','#5a3a22','#a47448',3,rel=.9,sss=.08,fino=18,verniz=.1)]; ag=T('ag','#5a94b8','#c4e8f8',2.5,rel=.12,sss=.5,verniz=1,rug=.12); a1=T('a1','#2f8a6a','#9ae8c4',4,sss=.5,verniz=.9); a2=T('a2','#c8801c','#ffd880',4,sss=.5,verniz=.9); a3=T('a3','#8a3a9a','#e0a4f0',4,sss=.5,verniz=.9); fg=T('fg','#c8b088','#fff4d8',4)
    # à direita os poros estão cheios d'água; à esquerda, de ar
    pos=[]
    for t in range(4000):
        r=R.uniform(.22,.62) if t<2500 else R.uniform(.10,.24); x=R.uniform(-4,4); z=R.uniform(-2.3,2.3)
        if all(math.hypot(x-a,z-b)>(r+c)*1.04+.05 for a,b,c in pos) and abs(x)>r*.5+.06 and abs(x)+r<4.1 and abs(z)+r<2.4: pos.append((x,z,r))
    for i,(x,z,r) in enumerate(pos): bola(r,(x,.3,z),gr[i%3],(1.05,1,.95),.17,1.4,sub=5 if r>.3 else 4,semente=i%13)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(4.05-X,X-.06),np.minimum(np.minimum(Y-.24+.05*ruido3(X,Y,Z,2,4),.9-Y),2.35-np.abs(Z)+.06*ruido3(X,Y,Z,2,5))),(0,-.5,-2.6),(4.3,1,2.6),.05,ag,1)
    fu=lambda X,Y,Z:np.minimum(np.minimum(4.05+X,-.06-X),np.minimum(np.minimum(Y-.55,.9-Y),2.35-np.abs(Z)+.06*ruido3(X,Y,Z,2,5))); implicito(fu,(-4.3,.4,-2.6),(0,1,2.6),.06,gr[2],1)
    def liv(x,z): return min(math.hypot(x-a,z-b)-c for a,b,c in pos)
    def bac(m,x0,x1,n,fl_=True,along=1.5):
        c=0
        for t in range(4000):
            x=R.uniform(x0,x1); z=R.uniform(-2.1,2.1); d=liv(x,z)
            if -.05<d<.16 and all(math.hypot(x-a,z-b)>.34 for a,b in usad):
                usad.append((x,z)); o=bola(.105,(x,-.30,z),m,(along,.9,.9),.05,sub=4,semente=c); a=R.uniform(0,3.1); o.rotation_euler=(0,a,0); d_=V((math.cos(a),0,-math.sin(a))); c+=1
                if fl_: tubo([V((x,-.30,z))+d_*.15,V((x,-.33,z))+d_*.27+V((.03,0,.05)),V((x,-.30,z))+d_*.38+V((-.02,0,-.03)),V((x,-.32,z))+d_*.50],.012,m,2,[1,.8,.6,.3])
                if c>=n: return
    usad=[]
    with grupo(G,'nitro'): bac(a1,-3.8,-.4,15); 
    with grupo(G,'nitra'): bac(a2,-3.8,-.4,13,False,1.9)
    with grupo(G,'desni'): bac(a3,.4,3.8,20)
    with grupo(G,'gas'): [mol('n2',(x,-.35,z),AT,1.0,a) for x,z,a in((.8,2.75,.4),(1.9,3.05,-.4),(2.9,2.8,.2))]; [bola(r,(x,-.42,z),ag,sub=4) for x,z,r in((1.1,1.6,.13),(1.35,2.0,.10),(2.3,1.9,.12),(3.1,1.2,.10),(.8,.2,.09))]
    estudio((.4,-15,1.0),(0,0,0),60); luz((0,-7,1),(0,0,0),230,(1,.96,.9),4); rende('solo-bacterias',1280,860,pecas=G)
elif q in('carbono','climax'):
    cl=q=='climax'; t=ondas(.07); terreno(3.4,1.35,[(.13,S['rv']),(.45 if cl else .32,S['hu']),(1.45,S['te']),(2.3,S['ro'] if cl else S['ar'])],t,passo=.055); C=cap(); B=rm(); esc=T('esc','#1c3a18','#3f7a2c',4,rel=.4)
    if cl:
        for i,(x,y,h,w) in enumerate(((-2.3,.55,2.7,1.05),(-.75,.75,3.4,1.2),(1.0,.65,3.0,1.1),(2.45,.5,2.6,1.0),(-1.55,-.3,1.4,.55),(.15,-.25,1.2,.5),(1.75,-.35,1.5,.55))): arvore((x,y,float(t(np.array(x),np.array(y)))),h,mt,F,B,w,i,170,5,.13 if h>2 else .055,1.05,miolo=esc)
        for k in range(5): x=-2.6+k*1.25; tronco([(x,-.2,.0),(x+.15,-.4,1.3),(x-.1,-.3,2.4),(x+.2,0,3.2)],.022,F[2],6,.8)
        fu=T('fu','#c8601c','#ffc070',4); [bola(.13,(-2.3+.17*s,.33,.4+k*.25),fu,(1,.8,.35),.08,sub=3,semente=k) for k in range(4) for s in((-1)**k,)]
        fr=[ramo(F[1],9,.42,.06,.1),ramo(F[0],9,.38,.06,.1)]
        for k in range(120): x=R.uniform(-3.3,3.3); y=R.uniform(-1.25,.4); copia(fr[k%2],(x,y,float(t(np.array(x),np.array(y)))),(0,0,R.uniform(0,6)),R.uniform(.7,1.2))
        for x in(-2.2,-.7,1.05,2.4): raizes(x,-1.36,-.1,6,1.25,ri,.055,.75)
        pedras(16,3.1,-1.34,-2.1,-1.5,S['ro'])
        for k in range(26): x=R.uniform(-3.2,3.2); bola(.05,(x,-1.37,R.uniform(-.5,-.08)),fu,(1.8,.5,.5),.1,sub=2)
        estudio((.8,-17,4.0),(0,0,1),60); luz((0,-8,3),(0,0,1),300,(1,.96,.86),5); rende('floresta-climax',1200,1160,pecas=G)
    else:
        with grupo(G,'arvore'): arvore((-1.35,.35,0),2.35,mt,F,B,1.35,3,330,6,.19,1.1,miolo=esc)
        gramado(C,t,3.25,1.28,420)
        with grupo(G,'cervo'):
            pe=T('pe','#8a5228','#dca468',5,rel=.7); cf=T('cf','#c8a878','#fff0d4',5); p=V((1.35,-.35,.02)); bicho([('e',(0,0,1.0),(.62,.24,.29)),('c',(-.42,0,1.1),(-.72,0,1.62),.17,.10),('e',(-.86,0,1.70),(.20,.095,.115)),('c',(-.95,0,1.66),(-1.10,0,1.60),.07,.05),('c',(-.40,-.12,.95),(-.43,-.13,.42),.11,.05),('c',(-.43,-.13,.42),(-.40,-.13,.02),.05,.04),('c',(-.34,.12,.95),(-.28,.13,.45),.11,.05),('c',(-.28,.13,.45),(-.30,.13,.02),.05,.04),('c',(.40,-.12,.95),(.48,-.14,.45),.15,.05),('c',(.48,-.14,.45),(.42,-.14,.02),.05,.04),('c',(.44,.12,.95),(.56,.13,.45),.15,.05),('c',(.56,.13,.45),(.52,.13,.02),.05,.04),('c',(.58,0,1.12),(.72,0,1.0),.06,.03),('c',(-.74,-.08,1.78),(-.60,-.20,1.92),.045,.03),('c',(-.74,.08,1.78),(-.62,.20,1.92),.045,.03)],p,1,pe); olho(p+V((-.90,-.085,1.73)),.028,pr,br); bola(.045,p+V((-1.13,-.01,1.61)),pr,sub=3)
            for k in range(8): bola(.035,p+V((-.1+.13*(k%4),-.235+.02*(k//4),1.12+.10*(k//4))),cf,(1,.3,1),sub=2)
            for s in(-1,1): tubo(curva([p+V((-.80,s*.05,1.80)),p+V((-.72,s*.14,2.02)),p+V((-.80,s*.22,2.25))],4),.026,cf,3,[1.2-.09*i for i in range(9)]); tubo([p+V((-.735,s*.13,2.0)),p+V((-.92,s*.17,2.14))],.02,cf,3)
        fu=T('fu','#c84c1c','#ffb070',4); cr=T('cr','#d8c8a8','#fffaf0',4); raizes(-1.35,-1.36,-.1,8,1.45,ri,.065,1.15)
        with grupo(G,'fungos'):
            tubo([(1.2,-1.15,.10),(1.9,-1.1,.13),(2.7,-1.12,.09)],.15,mt,7)
            for x,h,r in((1.45,.36,.15),(1.75,.48,.19),(2.05,.32,.13),(2.35,.42,.17),(2.62,.26,.11)): tubo([(x,-1.2,.18),(x+.02,-1.24,.18+h)],.04,cr,4); bola(r,(x+.02,-1.24,.18+h),fu,(1,1,.62),.04,sub=4)
            for k in range(22): x=1.1+k*.08; a=-1.57+R.uniform(-.7,.7); P=[V((x,-1.37,-.02))]; [P.append(P[-1]+V((math.cos(a+R.uniform(-.5,.5))*.15,0,math.sin(a+R.uniform(-.5,.5))*.15))) for _ in range(6)]; tubo(P,.014,cr,2)
        pedras(12,3.1,-1.34,-2.1,-1.3,S['ro'])
        with grupo(G,'gas'): [mol('co2',(x,-.9,z),AT,1.05,a) for x,z,a in((-3.1,3.5,.3),(-3.2,2.3,-.4),(1.1,3.7,.2),(2.3,3.3,-.3),(3.1,2.5,.5),(2.95,1.3,-.2))]
        estudio((.8,-17,3.6),(0,0,1),60); luz((0,-8,3),(0,0,1),300,(1,.96,.86),5); rende('floresta-carbono',1200,1080,pecas=G)
elif q=='fossil':
    ag=T('ag','#1c5a80','#6cc0d8',1.6,rel=.2,sss=.3,verniz=.9,rug=.15); a2=T('a2','#7ac4d8','#e4fbff',3,rel=.5,verniz=1,rug=.1); car=T('car','#0c0c10','#3a3a42',3,rel=.8,sss=0,verniz=.7,fino=14); pet=T('pet','#141008','#4a3a1c',3,rel=.1,sss=0,verniz=1,rug=.08); cal=T('cal','#c8bc9c','#fffaea',3,rel=.8); ti=T('ti','#8a3a24','#d88a60',4,rel=.6,veio=('#5a2416',5,.05)); me_=T('me','#5a6470','#b4c0cc',4,rel=.3,verniz=.7); fm=T('fm','#8a8480','#d8d4d0',3,rel=.6,sss=.5); co=T('co','#d8c8a0','#fffdf0',4); fi=T('fi','#3f8a3a','#b4e88a',4); pe=[T('pp','#c86a24','#ffcc80',4),T('pn','#a84c1c','#f4a860',4)]
    f=lambda X,Y:np.where(X>.15,0,0)+(.10*np.sin(X*2)*(X>.3)); costa=lambda X:-2.0+1.9/(1+np.exp(-(X-.1)*4.2))   # fundo do mar sobe até a praia
    prof=lambda X,Y:np.minimum(costa(X)+.08*np.sin(X*3+Y),0.02)
    for i,(d0,d1,m) in enumerate(((0,.24,S['ar']),(.24,.80,cal),(.80,1.12,car),(1.12,1.75,S['te']),(1.75,2.15,pet),(2.15,3,S['ro']))): 
        implicito(lambda X,Y,Z:np.minimum(np.minimum(3.9-np.abs(X)+.05*ruido3(X,Y,Z,1.2,1),1.1-np.abs(Y)+.03*ruido3(X,Y,Z,1.5,2)),np.minimum(np.minimum(prof(X,Y)-d0+(.05*ruido3(X,Y,0*Z,1.4,i) if i else 0)-Z,Z-prof(X,Y)+d1-.05*ruido3(X,Y,0*Z,1.4,i+1)),Z+3.3+.05*ruido3(X,Y,Z,1.4,9))),(-4.1,-1.3,-3.5),(4.1,1.3,.3),.055,m,1)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(3.88+X,1.02-np.abs(Y)),np.minimum(-.10+.035*np.sin(X*5+Y*3)+.03*np.sin(X*2.2-Y*4)-Z,Z-prof(X,Y)-.0)),(-4.1,-1.2,-2.4),(1.0,1.2,.1),.05,ag,1)
    [tubo(curva([(-3.8,-1.05,-.12),(-2.8,-1.05,-.06),(-1.8,-1.05,-.13),(-.8,-1.05,-.07),(.12,-1.0,-.11)],6),.035,a2,3)]
    with grupo(G,'usina'):
        for (x,y,w,d,h) in((1.75,.1,1.1,.9,.75),(2.75,.2,.8,.8,.55)): implicito(lambda X,Y,Z:np.minimum(np.minimum(w/2-np.abs(X-x),d/2-np.abs(Y-y)),np.minimum(h+.10*np.abs(((X-x)*5)%1-.5)-Z,Z+.05)),(x-w,y-d,-.1),(x+w,y+d,h+.2),.032,ti,0); [cubo((.10,.03,.14),(x-w/2+.16+j*.2,y-d/2-.01,h*.55)).data.materials.append(pr) for j in range(int(w/.2)-1)]
        for x,h in((1.45,2.0),(2.0,1.75)): tubo([(x,.35,.3),(x,.35,h*.6),(x,.35,h)],.13,me_,8,[1.5,1.05,.95]); tubo([(x,.35,h-.10),(x,.35,h)],.15,ti,8)
        bola(.42,(3.35,-.2,.25),me_,(1,1,.75),sub=5)
    with grupo(G,'fumaca'): [fumo((x+.12+k*.30,.35,z+.26+k*.42),.24+.12*k,fm,k+j*5,.8) for j,(x,z) in enumerate(((1.45,2.0),(2.0,1.75))) for k in range(3)]
    with grupo(G,'poco'): tubo([(.95,-1.13,.0),(.95,-1.14,-1.0),(.98,-1.13,-1.75)],.035,me_,4); [tubo([(.95+s*.22,-1.0,-.02),(.95,-1.0,.85)],.022,me_,3) for s in(-1,1)]; [tubo([(.95-.22*(1-z/.85),-1.0,z),(.95+.22*(1-z/.85),-1.0,z)],.014,me_,2) for z in(.18,.36,.54)]
    with grupo(G,'mar'):
        for x,z,r in((-3.3,-.55,.17),(-2.45,-.42,.14),(-1.5,-.62,.16),(-2.0,-1.0,.12)): bola(r,(x,-1.05,z),fi,sub=4); [bola(r*.42,V((x,-1.05,z))+v*r*.98,co,(1,1,1),sub=2) for v in esfera_pts(26,1) if v.y<.3]
        peixe((-2.85,-1.1,-1.25),.34,pe[0],pe[1],pr,1); peixe((-1.0,-1.1,-.65),.26,pe[0],pe[1],pr,-1)
        for k in range(16): x=-3.7+k*.17; bola(.07,(x,-1.08,float(prof(np.array(x),np.array(-1.)))+.03),co,(1.3,.7,.6),.12,sub=3,semente=k%5)
        [mol('co2',(x,-1.15,z),AT,.8,a) for x,z,a in((-3.2,.45,.3),(-2.1,.75,-.4),(-1.0,.40,.5))]
    C=cap(); gramado(C,plano,1.4,.95,60,2.4,(.4,.7))
    estudio((.8,-17,3.4),(0,0,-.4),60); luz((0,-8,1),(0,0,-.8),300,(1,.96,.9),5); rende('costa-fossil',1300,1140,pecas=G)
elif q in('lago','lagoverde'):
    v_=q=='lagoverde'; ag=T('ag',*(('#4a5a1c','#9aa84c') if v_ else ('#1c6a90','#8ad8e8')),1.5,rel=.2,sss=.3,verniz=.9,rug=.15); lo=T('lo','#2a2014','#6a5434',4,rel=.9,sss=.05,verniz=.2); bo=T('bo','#c4e8f4','#ffffff',3,rel=.05,verniz=1,rug=.08); al=[T('a0','#4a9a1c','#b8f04c',4,verniz=.8),T('a1','#6aa81c','#d8f870',4,verniz=.8)]; pv=[T('p0','#2f7a3a','#94e088',4,verniz=.8),T('p1','#3f8a30','#b0ec80',4,verniz=.8)]; pe=[T('pp','#c85a1c','#ffc070',4),T('pn','#a8401c','#f89c5c',4)] if not v_ else [T('pp','#8a8a78','#d8d8c4',4),T('pn','#7a7a68','#c4c4b0',4)]; ba=T('ba','#a83a5a','#f8a0b0',4)
    fu=lambda X:-2.15+2.3*(np.abs(X)/3.7)**5; fund=lambda X,Y:np.minimum(fu(X)+.06*np.sin(X*2.7+Y*2),.14)
    for i,(d0,d1,m) in enumerate(((0,.35,lo),(.35,.95,S['te']),(.95,4,S['ar']))): implicito(lambda X,Y,Z:np.minimum(np.minimum(3.9-np.abs(X)+.05*ruido3(X,Y,Z,1.2,1),1.1-np.abs(Y)+.03*ruido3(X,Y,Z,1.5,2)),np.minimum(fund(X,Y)-d0-Z+(.05*ruido3(X,Y,0*Z,1.4,i) if i else 0),np.minimum(Z-fund(X,Y)+d1,Z+3.3+.05*ruido3(X,Y,Z,1.4,9)))),(-4.1,-1.3,-3.5),(4.1,1.3,.4),.055,m,1)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(3.8-np.abs(X),1.0-np.abs(Y)),np.minimum(-.05+.03*np.sin(X*5+Y*3)+.025*np.sin(X*2.2-Y*4)-Z,Z-fund(X,Y))),(-4,-1.2,-2.5),(4,1.2,.1),.05,ag,1)
    C=cap(); [gramado(C,lambda x,y:np.minimum(.12,0*x+.12),.32,1.0,34,s*3.6,(.8,1.5)) for s in(-1,1)]
    def planta(x,h,m,mor=False):
        P=curva([(x,-1.05,float(fund(np.array(x),np.array(-1.)))),(x+.10,-1.08,-2.1+h*.4),(x-(.45 if mor else .08),-1.08,-2.1+h*.75),(x+(-1.0 if mor else .06),-1.06,-2.1+h*(.55 if mor else 1))],8); tubo(P,.026,m,4)
        for i in range(2,len(P),1):
            for s in(-1,1): d=V((s*.8,-.15,.5 if not mor else -.4)); lamina(([P[i],P[i]+d*.12+V((0,-.03,.06)),P[i]+d*.32,P[i]+d*.13+V((0,.03,-.05))],[(0,1,2,3)]),m,esp=.014)
    if not v_:
        with grupo(G,'plantas'): [planta(x,h,pv[i%2]) for i,(x,h) in enumerate(((-2.75,1.05),(-2.35,1.5),(-1.95,1.25),(-1.2,1.0),(.95,1.15),(1.5,1.65),(1.95,1.3),(2.45,1.15)))]
        with grupo(G,'peixes'): peixe((-.55,-1.12,-.75),.55,*pe,pr,1); peixe((.55,-1.15,-1.45),.36,*pe,pr,-1); peixe((-1.3,-1.12,-.45),.28,*pe,pr,1); peixe((2.45,-1.1,-.55),.30,*pe,pr,1)
        with grupo(G,'bolhas'): [bola(R.uniform(.035,.075),(R.choice((-2.3,-1.9,1.5,1.9,-1.2))+R.uniform(-.15,.15),-1.12,R.uniform(-1.4,-.2)),bo,sub=3) for _ in range(40)]
        for x in(-2.6,2.6,3.0): bola(.24,(x,-.3,.0),pv[0],(1,.8,.10),.05,sub=4)
        estudio((.8,-17,3.4),(0,0,-1),60); luz((0,-8,.5),(0,0,-1),300,(1,.97,.92),5); rende('lago-limpo',1300,860,pecas=G)
    else:
        with grupo(G,'algas'):
            for k in range(420): x=R.uniform(-3.45,3.45); y=R.uniform(-1.06,.95); bola(R.uniform(.05,.12),(x,y,.0-.10*R.random()*(y<-.9)),al[k%2],(1.2,1.1,.6),.12,sub=2,semente=k%5)
            for k in range(26): x=-3.2+k*.255; P=[V((x,-1.10,-.04))]; [P.append(P[-1]+V((R.uniform(-.06,.06),0,-.10))) for _ in range(R.randrange(2,6))]; tubo(P,.035,al[k%2],3,[1.2-.9*i/(len(P)-1) for i in range(len(P))])
        [planta(x,h,T('m%d'%i,'#5a4a1c','#a8944c',4),True) for i,(x,h) in enumerate(((-1.6,.8),(1.2,.75),(2.3,.7)))]
        with grupo(G,'peixes'): [peixe((x,-1.13,z),e,*pe,pr,s,rot=r) for x,z,e,s,r in((-.7,-1.95,.46,1,math.pi),(1.75,-1.90,.38,-1,math.pi+.1),(.35,-.22,.34,1,math.pi))]
        with grupo(G,'bacterias'): [setattr(bola(.05,(R.uniform(-2.7,2.7),-1.10,R.uniform(-2.12,-1.5)),ba,(1.9,.8,.8),sub=2),'rotation_euler',(0,R.uniform(0,3),0)) for _ in range(95)]
        ca=T('ca','#6a6a6c','#c0c0bc',4,rel=.7); [tubo([(3.95,-.55,.42),(3.45,-.55,.42),(3.25,-.55,.40)],.20,ca,8)]; tubo(curva([(3.2,-.56,.36),(3.05,-.58,.18),(3.0,-.6,-.05)],5),.13,lo,6)
        estudio((.8,-17,3.4),(0,0,-1),60); luz((0,-8,.5),(0,0,-1),300,(1,.97,.88),5); rende('lago-eutrofizado',1300,860,pecas=G)
elif q=='cadeia':
    ag=T('ag','#1c5a80','#7cc8dc',1.5,rel=.2,sss=.3,verniz=.9,rug=.15); tx=T('tx','#c81c4a','#ff7a9a',4,verniz=1); pl=[T('l0','#3f9a4a','#b8f4a0',4),T('l1','#c8901c','#ffe08c',4)]; p1=[T('pa','#6a8aa8','#d8ecfa',4),T('pb','#5a7a98','#b8d4ec',4)]; p2=[T('pc','#3f7a4a','#b8dc98',3),T('pd','#8a5a24','#e0b468',4)]; av=T('av','#c8ccd4','#ffffff',4,rel=.5); ci=T('ci','#5a6474','#a8b4c4',4,rel=.5); bi=T('bi','#c8801c','#ffd070',4,verniz=.8)
    implicito(lambda X,Y,Z:np.minimum(np.minimum(3.6-np.abs(X)+.05*ruido3(X,Y,Z,1.2,1),np.minimum(Y+.2,1.1-Y)),np.minimum(.30+.04*np.sin(X*4+Y*3)-Z,Z+3.3+.08*ruido3(X,Y,Z,1.2,3))),(-3.8,-.4,-3.6),(3.8,1.3,.6),.055,ag,1)
    def pont(c,r,n): [bola(.045,(c[0]+R.uniform(-r[0],r[0]),c[1],c[2]+R.uniform(-r[1],r[1])),tx,sub=2) for _ in range(n)]
    with grupo(G,'plancton'):
        for k in range(70): x=R.uniform(-3.3,3.3); z=R.uniform(-3.05,-2.35); o=bola(R.uniform(.05,.11),(x,-.3,z),pl[k%2],(R.choice((1,2.2)),.7,.8),.08,sub=3,semente=k%6); o.rotation_euler=(0,R.uniform(0,3),0)
        pont((0,-.4,-2.7),(3.2,.3),5)
    with grupo(G,'pequenos'): [(peixe((x,-.32,z),.30,*p1,pr,1),pont((x,-.50,z),(.14,.05),2)) for x,z in((-2.6,-1.55),(-1.75,-1.85),(-1.0,-1.5),(-.2,-1.85),(.6,-1.55),(1.4,-1.85),(2.2,-1.5))]
    with grupo(G,'grande'): peixe((-.4,-.40,-.52),1.15,*p2,pr,1); pont((-.5,-1.0,-.52),(.65,.16),17)
    with grupo(G,'ave'):
        p=V((1.7,-.1,.32)); bicho([('e',(0,0,1.45),(.52,.27,.32)),('c',(-.30,0,1.55),(-.52,0,1.98),.17,.10),('c',(-.52,0,1.98),(-.36,0,2.38),.10,.09),('c',(-.36,0,2.38),(-.50,0,2.72),.09,.10),('e',(-.62,0,2.78),(.19,.13,.13)),('c',(.35,0,1.42),(.92,0,1.18),.16,.05),('c',(0,-.1,1.2),(.02,-.1,.95),.10,.05),('c',(.12,.1,1.2),(.16,.1,.95),.10,.05)],p,1.0,av,.10); bicho([('e',(.12,-.24,1.48),(.52,.10,.24)),('c',(.35,-.22,1.40),(.95,-.14,1.16),.10,.03)],p,1,ci,.08)
        [tubo([p+V((x,y,.98)),p+V((x+.04,y,.5)),p+V((x,y,-.05))],.032,bi,4) for x,y in((.02,-.1),(.16,.1))]; tubo([p+V((-.74,0,2.77)),p+V((-1.0,-.02,2.70)),p+V((-1.32,-.03,2.62))],.055,bi,5,[1.2,.8,.2]); olho(p+V((-.68,-.115,2.82)),.032,pr,br); tubo(curva([p+V((-.52,0,2.88)),p+V((-.25,0,2.92)),p+V((.05,0,2.78))],4),.022,ci,3,[1.4-.13*i for i in range(9)])
        pont((1.62,-.40,1.78),(.32,.16),34); pont((1.25,-.22,2.35),(.06,.3),7)
    estudio((.6,-17,1.6),(0,0,0),60); luz((0,-8,.5),(0,0,-.5),300,(1,.97,.92),5); rende('cadeia-toxica',1000,1160,pecas=G)
elif q=='liquens':
    li=[T('l0','#c87a1c','#ffd870',5,rel=.8),T('l1','#8aa88a','#e4f4dc',5,rel=.8),T('l2','#a8b04c','#f0f4a4',5,rel=.8)]; mu=[tufo([F[1],F[0]],16,.14,1.0),tufo([F[1]],14,.12,1.1)]
    t=lambda X,Y:.55*np.exp(-((X+1.5)**2+(Y-.1)**2)*.55)+.40*np.exp(-((X-.4)**2+Y*Y)*.8)+.04*np.sin(X*5+Y*3); ro=lambda X,Y,Z:np.minimum(np.minimum(3.2-np.abs(X)+.10*ruido3(X,Y,Z,1.1,1),1.2-np.abs(Y)+.08*ruido3(X,Y,Z,1.3,2)),np.minimum(t(X,Y)+.05*ruido3(X,Y,Z,2.6,3)-Z,Z+1.9+.10*ruido3(X,Y,Z,1.2,4)))
    fr=lambda X,Y,Z:np.minimum(np.minimum(np.abs(X+.55+.25*np.sin(Z*2.1)+.1*np.sin(Z*6))-.045*(Z+1.7),np.abs(X-1.15-.2*np.sin(Z*2.6+1)-.08*np.sin(Z*7))-.05*(Z+1.5)),9)
    implicito(lambda X,Y,Z:np.minimum(ro(X,Y,Z),np.maximum(fr(X,Y,Z),Y+.75)),(-3.5,-1.4,-2.2),(3.5,1.4,1.2),.045,S['ro'],1)
    with grupo(G,'solo'): implicito(lambda X,Y,Z:np.minimum(np.minimum(3.1-np.abs(X),1.15-np.abs(Y)),np.minimum(t(X,Y)+.13*np.clip((X-.9)*1.1,0,1)+.03*ruido3(X,Y,Z,3,5)-Z,np.minimum(Z-t(X,Y)+.10,X-.95-.3*np.sin(Y*3)))),(.4,-1.3,-.5),(3.4,1.3,1),.045,S['hu'],1)
    with grupo(G,'liquens'):
        for k in range(36):
            x=R.uniform(-3.0,1.1); y=R.uniform(-1.1,.9); z=float(t(np.array(x),np.array(y))); r=R.uniform(.13,.34); m=li[k%3]; dx=(float(t(np.array(x+.05),np.array(y)))-z)/.05; dy=(float(t(np.array(x),np.array(y+.05)))-z)/.05; n=V((-dx,-dy,1)); M=n.to_track_quat('Z','Y').to_euler()
            o=bola(r,(x,y,z+.03),m,(1.1,1,.16),.35,2.4,sub=4,semente=k); o.rotation_euler=M; 
            for j in range(int(r*26)): a=j*2.4; d=r*.75*(j/(r*26))**.5; q_=n.to_track_quat('Z','Y')@V((math.cos(a)*d,math.sin(a)*d,r*.17)); bola(.034,V((x,y,z+.03))+q_,li[(k+1)%3],(1,1,.6),sub=2)
        for k in range(20): x=R.uniform(-3.0,1.2); z=R.uniform(-1.4,.1); bola(R.uniform(.08,.2),(x,-1.23,z),li[k%3],(1.1,.18,1),.35,2.4,sub=3,semente=k)
    with grupo(G,'musgo'):
        for k in range(300): x=R.uniform(-.2,2.9)**1 ; y=R.uniform(-1.1,1.0); (copia(mu[k%2],(x,y,float(t(np.array(x),np.array(y)))+.10*min(1,max(0,(x-.9)*1.1))),(0,0,R.uniform(0,6)),R.uniform(.8,1.3)) if R.random()<(x+.2)/2 else None)
        C=cap(); gramado(C,lambda X,Y:t(X,Y)+.12,.75,.9,22,2.25,(1.0,1.9)); raizes(2.1,-1.22,.15,5,.8,ri,.028,.5)
        B=rm(); s=(2.45,-.35,.3); tronco([s,(2.5,-.35,.8),(2.42,-.35,1.25)],.035,mt,5); [copia(B[k%3],(2.45+math.cos(k*2.4)*.16,-.35+math.sin(k*2.4)*.12,.75+k*.055),(math.sin(k)*.6,math.cos(k)*.6,k),1.25) for k in range(11)]
    with grupo(G,'frag'): [bola(r,(x,-1.32,z),S['ro'],(1.1,.8,.9),.3,1.5,sub=3,semente=k) for k,(x,z,r) in enumerate(((-.62,-.55,.10),(-.50,-.20,.08),(1.15,-.4,.10),(1.28,-.1,.07)))]
    estudio((.8,-15,4.0),(0,0,0),60); luz((0,-8,1),(0,0,-.5),260,(1,.96,.88),5); rende('rocha-liquens',1200,900,pecas=G)
elif q in('bacia','asfalto'):
    u=q=='asfalto'; ag=T('ag',*(('#5a4a24','#b09a5c') if u else ('#1c6a98','#8ad4f0')),2,rel=.2,verniz=1,rug=.12); lf=T('lf','#1c5a90','#7ac4f0',2,rel=.3,verniz=.9,rug=.15); nv=T('nv',*(('#7a8494','#d4dae4') if u else ('#b8c4d4','#ffffff')),2.5,rel=.4,sss=.6); go=T('go','#5aa4d0','#e0f6ff',3,rel=.05,verniz=1,rug=.08); as_=T('as_','#2a2a2e','#5c5c62',5,rel=.7,sss=0,verniz=.2,fino=30)
    t=lambda X,Y:.95/(1+np.exp((X-.2)*1.7))-.12+.05*np.sin(X*2+Y*2)*(0 if u else 1); rio=lambda X:.42*np.exp(-((X-2.45)/.52)**4); tt=lambda X,Y:t(X,Y)-rio(X); nl=(lambda X:-2.05+0*X) if u else (lambda X:-.95+.30/(1+np.exp((X-.2)*1.5)))
    lim=lambda X,Y,Z:np.minimum(np.minimum(3.6-np.abs(X)+.05*ruido3(X,Y,Z,1.2,1),1.2-np.abs(Y)+.03*ruido3(X,Y,Z,1.6,2)),Z+2.75+.06*ruido3(X,Y,Z,1.4,3))
    B_=((-3.8,-1.35,-3),(3.8,1.35,1.2)); implicito(lambda X,Y,Z:np.minimum(lim(X,Y,Z),np.minimum(tt(X,Y)-Z,Z-tt(X,Y)+(.13 if u else .30)-.04*ruido3(X,Y,0*Z,1.4,5))),*B_,.055,S['hu'],1); implicito(lambda X,Y,Z:np.minimum(lim(X,Y,Z),np.minimum(tt(X,Y)-(.13 if u else .30)+.04*ruido3(X,Y,0*Z,1.4,5)-Z,Z-nl(X))),*B_,.055,S['te'],1); implicito(lambda X,Y,Z:np.minimum(lim(X,Y,Z),np.minimum(np.minimum(nl(X),tt(X,Y)-.2)-Z,Z+2.32-.06*ruido3(X,Y,0*Z,1.4,6))),*B_,.055,lf,1); implicito(lambda X,Y,Z:np.minimum(lim(X,Y,Z),-2.32+.06*ruido3(X,Y,0*Z,1.4,6)-Z),*B_,.055,S['ro'],1)
    pedras(26,3.3,-1.2,(-2.25 if u else -2.2),(-2.1 if u else -1.05),S['ar'],0,(.04,.10))
    implicito(lambda X,Y,Z:np.minimum(np.minimum(1.18-np.abs(Y),Z-tt(X,Y)),-.20+.02*np.sin(X*7+Y*5)-Z),(1.6,-1.3,-.8),(3.4,1.3,.0),.045,ag,1)
    with grupo(G,'nuvem'): nuvem((-1.9,.1,3.15),1.05,nv,2,.42); nuvem((-.4,.4,3.45),.75,nv,5,.32)
    with grupo(G,'chuva'):
        for k in range(64): x=R.uniform(-3.0,.3); y=R.uniform(-1.1,.8); z=R.uniform(1.25,2.75); bola(.035,(x,y,z),go,(.8,.8,2.4),sub=2)
    if not u:
        B=rm(); esc=T('esc','#1c3a18','#3f7a2c',4,rel=.4); C=cap(); gramado(C,tt,3.45,1.15,420,onde=lambda x,y:abs(x-2.45)>.62)
        for i,(x,y,h,w) in enumerate(((-2.95,.5,1.15,.55),(-2.1,.65,1.35,.62),(-1.35,.3,1.0,.5),(-.55,.6,1.1,.55),(.35,.5,.95,.48),(1.15,.6,.85,.42),(-2.5,-.45,.8,.42),(-.9,-.5,.7,.38),(.55,-.5,.65,.36),(3.3,.5,.7,.35))): arvore((x,y,float(tt(np.array(x),np.array(y)))),h,mt,F,B,w,i,70,4,.06,.85,miolo=esc)
        for x in(-2.5,-.9,.55): raizes(x,-1.22,float(tt(np.array(x),np.array(-1.)))-.05,5,.75,ri,.035,.45)
        with grupo(G,'infiltra'): [bola(.045,(-3.1+.5*i+R.uniform(-.1,.1),-1.27,float(tt(np.array(-3.1+.5*i),np.array(-1.)))-.35-.28*j),go,(.8,.6,1.8),sub=2) for i in range(9) for j in range(4) if float(tt(np.array(-3.1+.5*i),np.array(-1.)))-.35-.28*j>float(nl(np.array(-3.1+.5*i)))]
        estudio((.8,-17,3.6),(0,0,.3),60); luz((0,-8,1),(0,0,0),300,(1,.97,.9),5); rende('bacia-mata',1240,1100,pecas=G)
    else:
        implicito(lambda X,Y,Z:np.minimum(np.minimum(np.minimum(3.58-np.abs(X),1.2-np.abs(Y)),1.75-X),np.minimum(tt(X,Y)+.07-Z,Z-tt(X,Y)+.02)),*B_,.045,as_,1)
        pa=[T('h%d'%i,a,b,3,rel=.5,sss=.1) for i,(a,b) in enumerate((('#d8b088','#fff0dc'),('#c87a5a','#ffc8a8'),('#a8b8c4','#ecf6ff'),('#d8c060','#fff4bc')))]; te=T('tl','#9a3a20','#e88a5c',5,rel=.8); ja=T('ja','#24384a','#6a94b4',3,verniz=1)
        with grupo(G,'casas'):
            for i,(x,y,w,h) in enumerate(((-3.05,.45,.62,1.0),(-2.25,.55,.62,1.45),(-1.45,.45,.62,.85),(-.65,.55,.60,1.15),(.15,.45,.58,.75),(.95,.5,.52,.55),(-2.65,-.45,.5,.5),(-1.05,-.45,.5,.5),(.5,-.45,.46,.42))):
                z=float(tt(np.array(x),np.array(y)))+.0; o=cubo((w,w*.9,h),(x,y,z+h/2)); o.data.materials.append(pa[i%4]); b=o.modifiers.new('b','BEVEL'); b.width=.02; b.segments=2
                me=bpy.data.meshes.new('t'); a=w*.58; d=w*.52; vs=[(-a,-d,0),(a,-d,0),(a,d,0),(-a,d,0),(-a,0,w*.42),(a,0,w*.42)]; me.from_pydata(vs,[],[(0,1,5,4),(2,3,4,5),(0,4,3),(1,2,5),(3,2,1,0)]); o=bpy.data.objects.new('t',me); bpy.context.scene.collection.objects.link(o); o.location=(x,y,z+h); me.materials.append(te)
                for r in range(max(1,int(h/.32))):
                    for c in(-1,1): cubo((w*.2,.02,.15),(x+c*w*.22,y-w*.45-.01,z+.20+r*.31)).data.materials.append(ja)
        with grupo(G,'enxurrada'): [tubo([(x0+j*.35,y+.05*math.sin(j*1.7+k),float(tt(np.array(x0+j*.35),np.array(y)))+.10) for j in range(n)],.045,ag,4,[.5+.8*math.sin(math.pi*(j+.5)/n) for j in range(n)]) for k,(x0,y,n) in enumerate(((-3.3,-1.05,14),(-2.9,-.85,13),(-2.0,-1.0,10),(-1.2,-.05,8)))]
        with grupo(G,'esgoto'): ca=T('ca','#6a6a6c','#c0c0bc',4,rel=.7); tubo([(1.15,-1.05,-.36),(1.6,-1.1,-.36),(1.98,-1.12,-.36)],.15,ca,8); lx=T('lx','#3a2c14','#7a6434',4,verniz=1); tubo(curva([(1.95,-1.13,-.38),(2.12,-1.14,-.46),(2.2,-1.14,-.68)],5),.10,lx,6); [bola(R.uniform(.03,.07),(2.45+R.uniform(-.42,.42),-1.2,-.40+R.uniform(-.12,.12)),lx,ondula=.2,sub=2) for _ in range(22)]
        estudio((.8,-17,3.6),(0,0,.3),60); luz((0,-8,1),(0,0,0),300,(1,.95,.9),5); rende('bacia-asfalto',1240,1100,pecas=G)
