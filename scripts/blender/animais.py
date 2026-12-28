from kit import *; import sys, numpy as np; from animais_util import *
# Esponja, cnidários e moluscos em corte
q=sys.argv[-1]; R=random.Random(4); limpa(); G={}
if q=='esponja':
    es=T('es','#c9771f','#f8cf78',3,rel=.6,fino=26); it=T('it','#d99a5a','#fbe2ac',4); co=T('co','#3f7fa8','#a8dcf0',5); fl=T('fl','#d8eef4','#ffffff',3); sp=T('sp','#cfc4ac','#fffaf0',3,sss=.15); ro=T('ro','#5a5248','#a89c88',2.5,rel=.8,sss=.05,verniz=.1)
    raio=lambda z:.95+.42*np.sin((z+2.1)*.72)-.22*np.clip(z-1.3,0,9)
    def campo(cx,cz,e,corte,sem):
        def f(X,Y,Z):
            X=(X-cx)/e; Y=Y/e; Z=(Z-cz)/e; r=np.hypot(X,Y); a=np.arctan2(Y,X); R0=raio(Z)+.07*ruido3(X,Y,Z,1.3,sem); d=R0-r; w=.46-.05*Z
            s=np.minimum(np.minimum(d,w-d),np.minimum(2.15-Z+.06*ruido3(X,Y,Z,2,sem+1),Z+2.2)); s=np.maximum(s,np.minimum(d,np.minimum(-1.85-Z,Z+2.3)))
            nz=9; na=16; iz=np.round((Z+1.7)/.42); zc=iz*.42-1.7; ap=(a+(iz%2)*math.pi/na); ac=np.round(ap/(2*math.pi/na))*(2*math.pi/na)-(iz%2)*math.pi/na; dist=np.sqrt((r*np.sin(a-ac))**2+(Z-zc)**2); por=dist-(.07+.05*np.clip(d/.4,0,1)); por=np.where((zc>-1.6)&(zc<1.8),por,9); s=np.minimum(s,por)
            if corte: s=np.minimum(s,np.maximum(Y+.02,-.30-X))
            return s*e
        return f
    implicito(campo(0,0,1,True,3),(-1.7,-1.7,-2.4),(1.7,1.7,2.4),.030,es,2); implicito(campo(2.15,-1.02,.52,False,8),(1.2,-.9,-2.3),(3.1,.9,.25),.024,es,2); implicito(campo(-2.0,-1.30,.40,False,12),(-2.8,-.7,-2.3),(-1.3,.7,-.3),.022,es,2)
    c=junta([bola(.062,(0,0,.05),co,sub=2),tubo([(0,0,.09),(0,0,.13),(0,0,.18)],.05,co,4,[.75,1,1.35]),tubo([(0,0,.12),(.03,0,.22),(-.02,.01,.32),(.03,0,.42)],.010,fl,3)])
    for k in range(17):
        z=-1.62+k*.205
        for j in range(26):
            a=6.283*(j+.5*(k%2))/26+R.uniform(-.03,.03); r=float(raio(np.array(z)))-(.46-.05*z)-.015; p=Vector((math.cos(a)*r,math.sin(a)*r,z))
            if p.y<.02 and p.x>-.32: continue
            iz=round((z+1.7)/.42); 
            if abs(z-(iz*.42-1.7))<.085 and abs(math.sin((a+(iz%2)*math.pi/16)*8))<.55: continue
            o=copia(c,p,e=1.0); o.rotation_euler=Vector((-math.cos(a),-math.sin(a),.35)).to_track_quat('Z','Y').to_euler()
    for k in range(120):
        a=R.uniform(0,6.283); z=R.uniform(-1.8,1.9); r=float(raio(np.array(z)))+.01; p=Vector((math.cos(a)*r,math.sin(a)*r,z))
        if p.y<0 and p.x>-.3: continue
        d=Vector((math.cos(a),math.sin(a),R.uniform(.1,.9))).normalized(); tubo([p-d*.1,p+d*.10,p+d*R.uniform(.2,.34)],.012,sp,2,[1,.9,.2])
    for x in(-1,1):
        for k in range(10):
            z=-1.5+k*.36; r=float(raio(np.array(z)))-.24
            if x<0: continue
            p=Vector((x*r,-.05,z)); 
            for t in(0,2.09,4.19): d=Vector((math.cos(t+k),-.1,math.sin(t+k))); tubo([p,p+d*.07,p+d*.14],.013,sp,2,[1,.8,.2])
    implicito(lambda X,Y,Z:elip(X,Y,Z,(.2,.1,-2.45),(3.3,1.3,.42))+.14*ruido3(X,Y,Z,1.1,5),(-3.3,-1.5,-3.0),(3.8,1.7,-1.9),.05,ro,1)
    estudio((1.6,-12,3.4),(0,0,0),60); luz((1,-6,1),(0,0,0),190,(1,.95,.88),3); rende('esponja-corte',1240,1060)
elif q=='cnid':
    ep=T('ep','#c8506a','#fbb0bc',3); me=T('me','#a8c8dc','#eefaff',3,sss=.5,rel=.15); ga=T('ga','#d08a2c','#ffdc8c',4); bo=T('bo','#8a2f4a','#e88a9c',4); cn=T('cn','#5a3f8c','#b89ae0',5); go=T('go','#a8407a','#f4a0cc',4); ro=T('ro','#5a5248','#a89c88',2.5,rel=.8,sss=.05,verniz=.1); sy=T('sy','#7f9ad0','#d8e6fb',3,sss=.5)
    with grupo(G,'polipo'):
        cx=-2.35
        ex=lambda X,Y,Z:np.minimum(.92+.10*np.sin(Z*1.1+1)-.10*np.clip(Z,0,2)-np.hypot(X-cx,Y)+.03*ruido3(X,Y,Z,1.4,4),np.minimum(1.0-Z+.35*np.clip(np.hypot(X-cx,Y)-.1,0,.6),Z+2.0))
        boca=lambda X,Y,Z:np.where(Z>.35,.20-np.hypot(X-cx,Y),-9)
        for (a,b,m,s) in((0,.13,ep,1),(.13,.27,me,2),(.27,.42,ga,3)):
            implicito(lambda X,Y,Z:np.minimum(np.minimum(np.minimum((d:=np.minimum(ex(X,Y,Z),-boca(X,Y,Z)))-a+.006,b-d),Y+.0),9),(-3.6,-1.2,-2.2),(-1.1,1.2,1.5),.032,m,2)
        for k in range(7):
            a=math.pi*(k+.5)/7; 
            tubo([(cx+math.cos(a)*r,math.sin(a)*r,z) for r,z in((.50,-1.5),(.47,-.8),(.42,-.1),(.3,.3))],.055,ga,4,[.6,1,1,.4])
        for k in range(15):
            a=6.283*k/15+.1
            if math.sin(a)<-.35: continue
            c,s=math.cos(a),math.sin(a); w=R.uniform(-.12,.12); P=curva([(cx+c*.55,s*.55,.95),(cx+c*.95,s*.9,1.35),(cx+c*(1.25+w),s*1.1,1.95),(cx+c*(1.15+w*2),s*1.05,2.5+w),(cx+c*(1.45+w),s*1.15,2.85+w)],6); tubo(P,.13,ep,6,[1.15-.85*i/(len(P)-1) for i in range(len(P))])
            for i in range(4,len(P)-1,3): bola(.034,P[i]+Vector((0,-.13*(1.15-.85*i/(len(P)-1)),0)),cn,sub=2)
        implicito(lambda X,Y,Z:elip(X,Y,Z,(cx,.1,-2.25),(1.55,1.0,.36))+.12*ruido3(X,Y,Z,1.2,5),(-4.1,-1.1,-2.8),(-.6,1.3,-1.7),.05,ro,1)
    with grupo(G,'medusa'):
        cx=2.1; cz=.75
        dome=lambda X,Y,Z:elip(X,Y,Z,(cx,0,cz-.35),(1.85,1.85,1.65))+.02*ruido3(X,Y,Z,1.4,6); ins=lambda X,Y,Z:elip(X,Y,Z,(cx,0,cz-.75),(1.62,1.62,1.02)); cav=lambda X,Y,Z:elip(X,Y,Z,(cx,0,cz+.42),(.95,.95,.20))
        tot=lambda X,Y,Z:np.minimum(np.minimum(dome(X,Y,Z),-ins(X,Y,Z)),Z-(cz-.72)); man=lambda X,Y,Z:np.minimum(cone(X,Y,Z,(cx,0,cz+.3),(cx,0,cz-1.15),.42,.30),9); canal=lambda X,Y,Z:cone(X,Y,Z,(cx,0,cz+.45),(cx,0,cz-1.8),.17,.15)
        corpo=lambda X,Y,Z:funde(tot(X,Y,Z),man(X,Y,Z),.16); oco=lambda X,Y,Z:np.maximum(cav(X,Y,Z),canal(X,Y,Z)); C=((.1,-2.1,-1.6),(4.1,2.1,2.4))
        implicito(lambda X,Y,Z:np.minimum(np.minimum(corpo(X,Y,Z)-.075,-oco(X,Y,Z)-.09),Y+.01),*C,.036,me,2)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=corpo(X,Y,Z)),.08-d),np.minimum(Y+.0,-oco(X,Y,Z)-.0)),*C,.034,ep,2)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=-oco(X,Y,Z)),.10-d),np.minimum(Y+.0,corpo(X,Y,Z))),*C,.034,ga,2)
        for s in(-1,1): bola(.17,(cx+s*.62,.08,cz+.27),go,(1.4,1,.7),.12,sub=4,semente=s+2)
        for k in range(26):
            a=6.283*k/26
            if math.sin(a)<-.12: continue
            c,s=math.cos(a),math.sin(a); L=R.uniform(1.5,2.3); w=R.uniform(-.15,.15); P=curva([(cx+c*1.66,s*1.66,cz-.66),(cx+c*1.74+w*.4,s*1.7,cz-1.1),(cx+c*1.62+w,s*1.6,cz-.7-L*.55),(cx+c*1.72-w,s*1.6,cz-.7-L)],6); tubo(P,.050,ep if k%2 else sy,4,[1.1-.8*i/(len(P)-1) for i in range(len(P))])
        for s in(-1,1): 
            P=curva([(cx+s*.26,.05,cz-1.1),(cx+s*.42,.0,cz-1.6),(cx+s*.30,.05,cz-2.1),(cx+s*.52,0,cz-2.6)],7); tubo(P,.14,bo,6,[1.1-.8*i/(len(P)-1) for i in range(len(P))])
            P=[p+Vector((s*.10,-.05,0))+Vector((0,0,.05*math.sin(i*1.9))) for i,p in enumerate(P)]; tubo(P,.07,ep,5,[1-.6*i/(len(P)-1) for i in range(len(P))])
    estudio((.8,-15,1.6),(0,0,0),60); luz((0,-7,1),(0,0,0),220,(1,.95,.9),4); rende('polipo-medusa',1320,900,pecas=G)
elif q=='caracol':
    pe=T('pe','#9a7a58','#ecd6b0',4,rel=.6,fino=24,veio=('#7a5c3c',9,.03)); co=T('co','#a8642c','#f2cc8c',2,rel=.35); co2=T('co2','#5f3418','#a8663a',3); ma=T('ma','#c8707a','#f8c0c0',4); gl=T('gl','#6a4a24','#b88a50',6,rel=.6); cor_=T('cor','#a01f28','#f07a70',5); pu=T('pu','#4a86a8','#b4dcec',4); go=T('go','#d0a840','#ffe9a0',5); ol=T('ol','#1a1614','#4a403a',4)
    f=lambda X,Y,Z:funde(funde(funde(cone(X,Y*.8,Z,(-3.0,0,-1.45),(-.6,0,-1.25),.10,.50),cone(X,Y*.8,Z,(-.6,0,-1.25),(1.6,0,-1.05),.50,.52),.3),cone(X,Y,Z,(1.5,0,-1.0),(2.55,0,-.42),.54,.50),.35),np.minimum(cone(X,Y*.62,Z,(-2.8,0,-1.62),(1.85,0,-1.60),.16,.40),Z+1.72),.18)+.035*ruido3(X,Y,Z,2.2,3)
    implicito(f,(-3.4,-1.2,-1.8),(3.3,1.2,.4),.04,pe,2)
    for y,h in((-.20,1.0),(.20,1.08)):
        P=curva([(2.55,y,-.1),(2.85,y*1.6,.35),(3.05,y*2.0,.35+h*.75)],7); tubo(P,.075,pe,5,[1.1-.45*i/(len(P)-1) for i in range(len(P))]); bola(.095,P[-1],pe,sub=3); bola(.050,P[-1]+Vector((.03,-.06,.03)),ol,sub=3)
        P=curva([(2.82,y*.9,-.42),(3.05,y*1.4,-.50),(3.22,y*1.6,-.62)],6); tubo(P,.05,pe,4)
    def esp(z0,x0,voltas,r0,m,rf,faixa=False,n=150,y=0):
        P=[];Q=[]
        for i in range(n): 
            u=i/(n-1); a=u*voltas*6.283; e=math.exp(-2.9*u); d=r0*e*.62; P.append(Vector((x0+math.cos(a-1.15)*d,y-.52*u*r0*.5,z0+math.sin(a-1.15)*d))); Q.append(rf*e)
        return P,Q
    # massa visceral em espiral, coberta pelo manto; a concha sai inteira para cima
    P,Q=esp(.10,-.45,2.3,1.55,None,.60); tubo(P,1,gl,10,[r*.98 for r in Q])
    tubo([p+Vector((0,-r*.80,r*.35)) for p,r in zip(P[:70],Q[:70])],.16,go,5,[.6+.5*math.sin(i*.6)**2 for i in range(70)])
    implicito(lambda X,Y,Z:np.minimum(elip(X,Y,Z,(.55,-.05,-.42),(1.0,.86,.72))+.06*ruido3(X,Y,Z,1.6,8),9),(-.7,-1.1,-1.3),(1.8,1.1,.5),.04,ma,2)
    for k in range(9): x=.05+k*.13; tubo([(x,-.72-.10*math.sin(k*.4),-.75),(x+.05,-.86,-.42),(x+.02,-.66,-.08)],.026,pu,3)
    bola(.17,(.05,-.86,-.02),cor_,(1.2,.8,1),.1,sub=4)
    with grupo(G,'concha'):
        P,Q=esp(2.75,-.45,2.75,1.75,None,.74); o=tubo(P,1,co,14,Q)
        for d,w in((-.55,.12),(.0,.16),(.52,.10)): tubo([p+Vector(((p.x+.45)*0,-r*.93*math.cos(d),0))+ (Vector((p.x+.45,0,p.z-2.75)).normalized()*r*.96*math.sin(d) if (p-Vector((-.45,p.y,2.75))).length>.02 else Vector()) for p,r in zip(P,Q)],w,co2,5,[r/.74 for r in Q])
        t=(P[0]-P[2]).normalized(); u=t.orthogonal().normalized(); w=t.cross(u); tubo([P[0]+(u*math.cos(a)+w*math.sin(a))*Q[0]*.98 for a in[6.283*k/30 for k in range(30)]],.10,co,6,fecha=True); o=bola(Q[0]*.90,P[0]+t*.02,ol,(1,1,.10),sub=5); o.rotation_euler=t.to_track_quat('Z','Y').to_euler()
    estudio((1.0,-14,2.4),(0,0,.6),60); luz((0,-7,1),(0,0,.6),220,(1,.94,.86),3.5); rende('caracol-partes',1180,1080,pecas=G)
elif q=='mexilhao':
    ex=T('ex','#1f2c4a','#5a78a8',2.2,rel=.5,veio=('#141c30',3,.02)); na=T('na','#b8c4dc','#fbf4ff',2,sss=.2,rug=.2,verniz=.9,rel=.12); ma=T('ma','#c88a5a','#f8d8b0',4); br=T('br','#c8662c','#fbbd84',4); pe=T('pe','#7a3f2a','#c98464',4); mu=T('mu','#d8b8a0','#fff0e0',5); vi=T('vi','#8a6a2c','#d8b870',5); bi=T('bi','#5a4018','#a8864c',4)
    # contorno do mexilhão no plano xz; cada valva é uma tigela rasa
    def cont(X,Z): return 1-np.sqrt((X/(2.05))**2+((Z-.10*X)/(1.02+.26*np.tanh(X*1.1)))**2)
    def valva(X,Y,Z,y0,s,dz):
        Z=Z-dz; c=np.clip(cont(X,Z),0,1); h=.80*np.sqrt(1-(1-c)**2); d=h-s*(Y-y0); return np.minimum(np.minimum(d,.13-d),cont(X,Z)*1.0)
    with grupo(G,'cima'):
        implicito(lambda X,Y,Z:valva(X,Y,Z,.35,1,1.32)+.012*np.sin(cont(X,Z-1.32)*46)*(Y>.4),(-2.3,.2,-.2),(2.3,1.4,2.9),.032,na,1)
        for(x,z,r) in((-1.25,1.22,.20),(1.15,1.52,.33)): bola(r,(x,.62 if x<0 else .72,z),mu,(1,.35,1),.05,sub=4)
    implicito(lambda X,Y,Z:valva(X,Y,Z,.35,1,-1.32),(-2.3,.2,-2.9),(2.3,1.4,.2),.032,na,1)
    for s,g in((1,'cima'),(-1,None)):
        L=[]
        for k in range(5): pass
        ax=[(2.05*math.cos(t),(1.02+.26*math.tanh(2.05*math.cos(t)*1.1))*math.sin(t)+.205*math.cos(t)) for t in[6.283*i/70 for i in range(70)]]
        ctx=grupo(G,'cima') if g else None
        if ctx: ctx.__enter__()
        tubo([(x,.36,z+1.32*s) for x,z in ax],.075,ex,6,fecha=True)
        if ctx: ctx.__exit__()
    dz=-1.32
    tubo([(x*.90,.30,z*.88+dz) for x,z in ax],.10,ma,6,[1+.25*math.sin(i*1.7) for i in range(70)],fecha=True)
    for j,(k0,y) in enumerate(((.74,.42),(.60,.24))):
        for i in range(38):
            x=-1.05+i*.066; zt=dz+.10+.10*x; a=(k0-.10*j)*(1-(abs(x-.18)/1.36)**2.6); tubo([(x,y+.02,zt+a*.12),(x+.03,y-.08,zt-a*.45),(x+.01,y+.04,zt-a)],.030,br,3)
        tubo([(-1.08+i*.27,y-.02,dz+.10+.10*(-1.08+i*.27)+.06) for i in range(10)],.055,br,4)
    implicito(lambda X,Y,Z:funde(elip(X,Y,Z,(-.35,.38,dz+.33),(.95,.34,.36)),cone(X,Y,Z,(-.6,.2,dz+.25),(-1.35,-.05,dz-.35),.24,.10),.16)+.03*ruido3(X,Y,Z,2,4),(-1.7,-.3,-2.0),(.9,.9,-.4),.032,vi,2)
    implicito(lambda X,Y,Z:cone(X,Y,Z,(-.62,.05,dz+.12),(-1.42,-.20,dz-.42),.20,.09)+.02*ruido3(X,Y,Z,2,4),(-1.8,-.6,-2.1),(-.2,.4,-.8),.028,pe,2)
    for k in range(9): a=-2.2-.12*k; tubo(curva([(-1.30,-.10,dz-.35),(-1.5+.05*k,-.25,dz-.75),(-1.75+.12*k,-.3,dz-1.20-.05*(k%3))],5),.016,bi,3)
    for(x,z,r) in((-1.42,dz-.02,.19),(1.28,dz+.18,.34)): bola(r,(x,.38,z),mu,(1,.9,1),.05,sub=4); [bola(r*.12,(x+math.cos(a)*r*.55,.38-r*.80,z+math.sin(a)*r*.55),br,sub=2) for a in[k*.9 for k in range(7)]]
    estudio((.6,-13,1.2),(0,0,0),60); luz((0,-7,1),(0,0,0),210,(1,.95,.9),3.5); rende('mexilhao-aberto',1040,1240,pecas=G)
elif q=='lula':
    pe=T('pe','#b8503f','#f8c4ac',3,rel=.3); inn=T('inn','#d8a890','#fdeadb',4,sss=.45); fi=T('fi','#a8405a','#f4a8b4',3); br=T('br','#c04a3a','#ffa890',5); co=T('co','#8a1f2c','#f07070',5); ti=T('ti','#1c2030','#5a6480',4); vi=T('vi','#b8862c','#f8dc90',4); gl=T('gl','#c8b890','#fffbe8',3,alfa=.95); ol=T('ol','#d8dce0','#ffffff',4,rug=.12,verniz=1); pu=T('pu','#0c0c10','#2c2c34',4,verniz=1); cr=bpy.data.materials.new('x')
    pt=T('pt','#7a2c24','#b8584a',5)
    rr=lambda X:.88*np.tanh(np.clip(X+3.15,0,9)*.95)**.85*(1-.012*np.clip(X+.6,0,9)**2)
    man=lambda X,Y,Z:np.minimum((rr(X)-np.sqrt((Y*1.08)**2+Z*Z))*.9+.012*ruido3(X,Y,Z,1.6,3),1.25-X)
    jan=lambda X,Y,Z:np.maximum(np.maximum(Y+.10+.04*ruido3(X,Y,Z,1.4,5),-X-2.35),X-1.02)   # abre a parede da frente, deixa a ponta e a borda
    implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=man(X,Y,Z)),np.where(X>1.15,9,.16-d)),jan(X,Y,Z)),(-3.2,-1.0,-1.0),(1.35,1.0,1.0),.030,pe,2)
    implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=man(X,Y,Z)-.15),.05-d),jan(X,Y,Z)-.03),(-3.2,-1.0,-1.0),(1.35,1.0,1.0),.030,inn,2)
    # nadadeiras na ponta
    for s in(-1,1): implicito(lambda X,Y,Z:np.minimum(.07-np.abs(Y-.12-.05*np.sin(X*3))*1.0,np.minimum((1-np.abs((X+2.35)/.95)**1.5-((Z*s-.35)/1.10)**2),s*Z-.05)*.8),(-3.4,-.4,-1.6),(-1.2,.5,1.6),.030,fi,3)
    tubo([(-2.7,.45,.12),(-1.2,.62,.14),(.4,.62,.15),(1.1,.55,.15)],.075,gl,5,[.3,1,1.1,.8])
    implicito(lambda X,Y,Z:funde(elip(X,Y,Z,(-1.75,.05,.02),(.70,.36,.36)),elip(X,Y,Z,(-.55,.10,.15),(.95,.30,.30)),.2)+.05*ruido3(X,Y,Z,2,4),(-2.6,-.5,-.6),(.6,.6,.7),.032,vi,2)
    with grupo(G,'branquias'):
        for z0,s in((-.32,-1),(.45,1)):
            for i in range(20): x=-.95+i*.085; h=.30*math.sin(math.pi*(i+1)/21)**.6; tubo([(x,-.18,z0),(x-.03,-.36,z0+s*h*.5*0+h*.5),(x-.05,-.30,z0+h)],.022,br,3); tubo([(x,-.18,z0),(x-.03,-.36,z0-h*.4),(x-.05,-.30,z0-h*.75)],.022,br,3)
            tubo([(-1.0,-.18,z0),(0,-.24,z0),(.75,-.16,z0)],.045,co,4)
        for z0 in(-.30,.42): bola(.12,(-1.10,-.22,z0),co,(1.2,1,1),.1,sub=4)
        bola(.17,(-1.38,-.30,.06),co,(1.3,1,1),.1,sub=4,semente=3); tubo([(-1.38,-.3,.06),(-1.25,-.28,.25),(-1.10,-.22,.42)],.035,co,4); tubo([(-1.38,-.3,.06),(-1.25,-.28,-.12),(-1.10,-.22,-.30)],.035,co,4)
    implicito(lambda X,Y,Z:cone(X,Y,Z,(-.75,-.33,-.02),(.45,-.20,-.05),.13,.05),(-1.1,-.6,-.3),(.7,.1,.3),.024,ti,2)
    # cabeça, olho, sifão e braços
    cab=lambda X,Y,Z:funde(elip(X,Y,Z,(1.55,0,.10),(.72,.56,.56)),cone(X,Y,Z,(1.6,0,.08),(2.35,0,.05),.46,.34),.2)+.02*ruido3(X,Y,Z,2,6)
    implicito(cab,(.7,-.8,-.7),(2.9,.8,.9),.034,pe,2); bola(.27,(1.70,-.42,.16),ol,(1,.62,1),sub=5); bola(.15,(1.72,-.56,.16),pu,(1.25,.35,.75),sub=4); tubo([(1.70+math.cos(a)*.29,-.47,.16+math.sin(a)*.27) for a in[6.283*k/24 for k in range(24)]],.045,pt,4,fecha=True)
    with grupo(G,'sifao'): implicito(lambda X,Y,Z:np.minimum(cone(X,Y,Z,(.85,-.34,-.46),(1.95,-.46,-.80),.30,.20),-cone(X,Y,Z,(1.0,-.36,-.50),(2.6,-.62,-1.0),.20,.15)),(.5,-.8,-1.1),(2.2,.1,0),.022,inn,2)
    for k in range(8):
        u=(k-3.5)/3.5; y=-.22 if k%2 else .15; P=curva([(2.2,y*.6,.05+u*.24),(2.9,y,.05+u*.52),(3.7,y+.05,.05+u*(.70)+.06*math.sin(k*2)),(4.4-abs(u)*.3,y,.05+u*.95+.12*math.sin(k*3))],8); n=len(P); tubo(P,.155,pe,6,[1-.86*i/(n-1) for i in range(n)])
        for i in range(5,n-1,2): r=.155*(1-.86*i/(n-1)); bola(r*.42,P[i]+Vector((0,-r*.92,-r*.2)),inn,(1,.6,1),sub=2)
    for s in(-1,1):
        P=curva([(2.3,-.28,.05+s*.12),(3.4,-.36,.05+s*.30),(4.5,-.34,.05+s*.12),(5.3,-.34,.05+s*.42),(5.75,-.34,.05+s*.55)],9); n=len(P); tubo(P,.075,fi,5,[1 if i<n*.74 else 1+1.5*math.sin(math.pi*(i-n*.74)/(n*.27)) for i in range(n)])
        for i in range(int(n*.77),n-1): 
            for t in(-1,1): bola(.034,P[i]+Vector((0,-.15,t*.05)),inn,(1,.6,1),sub=2)
    for k in range(230):
        x=R.uniform(-2.9,2.6); a=R.uniform(.3,1.35) if R.random()<.5 else R.uniform(-1.35,-.3); 
        if x<1.2: r=float(rr(np.array(x)))*1.005; p=Vector((x,-math.cos(a)*r/1.08,math.sin(a)*r)); 
        else: continue
        if p.y<-.10 and -2.35<x<1.02: continue
        o=bola(R.uniform(.018,.045),p,pt,(1,1,1),sub=2)
    estudio((.8,-15,2.0),(1,0,0),60); luz((0,-7,1),(1,0,0),220,(1,.95,.88),4); rende('lula-corte',1480,560,pecas=G)
