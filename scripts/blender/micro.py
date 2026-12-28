from kit import *; import sys, numpy as np
# HIV em corte, malária na hemácia, Trypanosoma no coração e o embrião em três cortes
q=sys.argv[-1]; R=random.Random(4); limpa(); G={}
def T(n,a,b,e=5,**k): return tecido(n,a,b,e,k.pop('rel',.38),k.pop('sss',.35),**{'verniz':.5,**k})
def poe(L,loc,rot=(0,0,0),e=1):
    import mathutils; M=mathutils.Matrix.Translation(loc)@mathutils.Euler(rot).to_matrix().to_4x4()@mathutils.Matrix.Scale(e,4); bpy.context.view_layer.update()
    for o in L: o.matrix_world=M@o.matrix_world
def junta(L):
    bpy.ops.object.select_all(action='DESELECT'); L=[malha(o) if o.type=='CURVE' else o for o in L]
    for o in L: o.select_set(True)
    bpy.context.view_layer.objects.active=L[0]; bpy.ops.object.join(); bpy.ops.object.transform_apply(location=True); o=bpy.context.object; o.location=(0,0,-50); return o
if q in('virus','fusao'):
    en=T('en','#8a5a2a','#ecc07a',3,veio=('#6a401c',9,.03)); li=T('li','#c98a3a','#ffe0a0',4); ma=T('ma','#4f7f8f','#b0dcdc',3,veio=('#3a6270',9,.03)); gp=T('gp','#a83a52','#f79aa8',4); hs=T('hs','#7a4a8a','#d0a8e0',4); cs=T('cs','#3f6fa0','#a8d0f0',3,rel=.45); rn=T('rn','#2f8f70','#a4f0cc',5); rt=T('rt','#d08a1c','#ffdc84',5); it=T('it','#a8482f','#f0a080',5)
    def esp():
        L=[bola(.045,(0,0,.05),hs,sub=2),bola(.045,(0,0,.13),hs,sub=2),bola(.045,(0,0,.21),hs,sub=2)]
        for k in range(3): a=k*2.094; L.append(bola(.125,(math.cos(a)*.105,math.sin(a)*.105,.34),gp,(1,1,.95),.14,2.4,sub=3,semente=k))
        return junta(L)
    ES=esp()
    def virion(rr=2.0):
        """Vírion aberto: envelope de lipídios, matriz, capsídeo em cone com o RNA."""
        def casca(r,e,m,ab,sem,s=.045):
            jan=lambda X,Y,Z:np.maximum(-(Y+.0)-ab+.05*ruido3(X,Y,Z,1.4,sem),-9)
            f=lambda X,Y,Z:np.minimum(np.minimum((d:=r-np.sqrt(X*X+Y*Y+Z*Z)+.025*ruido3(X,Y,Z,1.3,sem)),e-d),Y+ab+.05*ruido3(X,Y,Z,1.5,sem)); return implicito(f,(-r-.1,-r-.1,-r-.1),(r+.1,r+.1,r+.1),s,m,3)
        casca(rr,.16,en,.62,3); casca(rr*.90,.10,ma,.40,5)
        g=bola(.052,(0,0,-50),li,sub=2)
        for k in range(1500):
            v=esfera_pts(1500,rr*.96)[k] if k==0 else PT[k]
            if k==0: PT[:]=esfera_pts(1500,rr*.965)
            if -.80<v.y<-.56: copia(g,Vector((v.x,v.y+.02,v.z))*1.0)
        for v in esfera_pts(74,rr*.985):
            if v.y>-.66: o=copia(ES,v,e=.95*(rr/2)**.5); o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
        # capsídeo: hexâmeros formam um cone, aberto na frente
        H=2.35*rr/2; ang=.30
        for j in range(15):
            z=-H/2+H*(j+.5)/15; r=(.36+.44*(j/14)**.9)*rr/2; n=max(6,int(6.283*r/.215))
            for i in range(n):
                a=6.283*(i+.5*(j%2))/n; 
                if math.sin(a)<-.42 and 0<j<14: continue
                p=Vector((math.cos(a)*r,math.sin(a)*r+.25,z)); p=Vector((p.x*math.cos(ang)+p.z*math.sin(ang),p.y,-p.x*math.sin(ang)+p.z*math.cos(ang))); bola(.125,p,cs,(1,1,.9),.16,2.4,sub=3,semente=(i+j)%5)
        for s in(-1,1):
            P=[]; 
            for k in range(44): u=k/43; z=(-.42+.82*u)*H; r=(.20+.24*u)*rr/2; a=k*.95+s*1.6; p=Vector((math.cos(a)*r*.9,.16+math.sin(a)*r*.55,z)); P.append(Vector((p.x*math.cos(ang)+p.z*math.sin(ang),p.y,-p.x*math.sin(ang)+p.z*math.cos(ang))))
            tubo(P,.042,rn,4)
        for (x,z) in((.16,.62),(-.02,-.12),(.40,.30)): p=Vector((x*math.cos(ang)+z*math.sin(ang),-.22,-x*math.sin(ang)+z*math.cos(ang))); bola(.135,p,rt,(1.2,1,.9),.22,2.2,sub=4,semente=int(x*9)); bola(.09,p+Vector((.13,-.02,.06)),rt,ondula=.2,sub=3)
        for(x,z) in((.30,-.20),(-.10,.36)): p=Vector((x*math.cos(ang)+z*math.sin(ang),-.20,-x*math.sin(ang)+z*math.cos(ang))); bola(.10,p,it,(1.2,1,.9),.22,2.2,sub=4,semente=7)
    PT=[]
    if q=='virus':
        virion(); estudio((1.2,-11,2.0),(0,0,0),60); luz((0,-6,2),(0,0,0),180,(1,.94,.88),3); rende('hiv-corte',1080,1060)
    else:
        # RNA viral → DNA: a transcriptase corre sobre a fita e a integrase cola no cromossomo
        pass
elif q=='retro':
    B={'A':T('A','#a8332c','#f08a72'),'T':T('T','#c98a1f','#ffd887'),'U':T('U','#c98a1f','#ffd887'),'C':T('C','#2c659c','#90c6ec'),'G':T('Gu','#3f8450','#a9dba0')}; RD={'A':'T','U':'A','C':'G','G':'C'}
    rn=T('rn','#2f8f70','#a4f0cc',5,fino=26); dn=T('dn','#b98a4a','#f3d9a2',fino=26); rt=T('rt','#c97a22','#ffd68a',2.4,veio=('#9a5a18',4,.03)); r2=T('r2','#a85a2a','#f0b070',2.6)
    def base(p0,p1,m,r=.14): p0,p1=Vector(p0),Vector(p1); tubo([p0,p0.lerp(p1,.12),p0.lerp(p1,.5),p0.lerp(p1,.88),p1],r,m,5,[.55,.95,1.12,1.02,.72])
    seq='GAUUACCGUACACUUGCAGGU'; X=[-4.4+k*.44 for k in range(21)]; zz=lambda x:.55+.22*math.sin(x*.9); P=[Vector((x,-.1,zz(x))) for x in X]; tubo(P,.115,rn,6)
    for k,p in enumerate(P): bola(.19,p,rn,ondula=.1,sub=4,semente=k%6); base(p,p-Vector((0,0,.60)),B[seq[k]])
    with grupo(G,'dna'):
        Q=[p-Vector((0,0,1.36)) for p in P[7:]]; Q0=[Vector((x,-.1,z)) for x,z in()]; tubo(Q,.115,dn,6)
        for k,p in enumerate(Q): bola(.19,p,dn,ondula=.1,sub=4,semente=k%6); base(p,p+Vector((0,0,.70)),B[RD[seq[7+k]]])
    # enzima em mão: palma, dedos e polegar em volta das duas fitas, aberta na frente
    def f(X,Y,Z):
        d=1-np.sqrt(((X+1.45)/1.75)**2+((Y-.35)/1.35)**2+((Z+.05)/1.95)**2)+.14*ruido3(X,Y,Z,.6,3)+.03*ruido3(X,Y,Z,1.8,5); c=np.sqrt(((Z+.13)/1.12)**2+((Y+.35)/1.25)**2)-1+.07*ruido3(X,Y,Z,1.1,9); return np.minimum(np.minimum(d*1.7,c*1.1),Y+.45+.15*ruido3(X,Y,Z,.8,11))
    with grupo(G,'enzima'): implicito(f,(-3.4,-.9,-2.2),(.5,1.9,2.2),.045,rt,3); bola(.55,(-.05,.75,-1.25),r2,(1.2,.8,.9),.12,sub=5); bola(.5,(.25,.85,1.35),r2,(1.1,.8,.9),.12,sub=5,semente=3)
    estudio((.8,-15,1.8),(0,0,0),60); luz((0,-7,3),(0,0,0),210,(1,.95,.88),3.5); rende('transcriptase',1320,720,pecas=G)
elif q in('malaria','chagas'):
    me=tecido('me','#8f1f1c','#e0604c',3,.35,.4,veio=('#6f1412',8,.03),verniz=.45); pl=T('pl','#5a4a9a','#b8a8f0',4,rel=.4); nu=T('nu','#a83a6a','#f49ac0',5); pg=T('pg','#4a3018','#9a7040',5); vac=T('vac','#c9b8e8','#f4ecff',3)
    def disco(X,Y,Z):
        r=np.hypot(X,Z); t=.47-np.hypot(r-1.24,Y); c=np.where(r<1.24,.15-np.abs(Y),-9); h=np.clip(.5+.5*(t-c)/.22,0,1); return c*(1-h)+t*h+.22*h*(1-h)
    if q=='malaria':
        # três momentos: anel jovem, célula cheia de merozoítos e a hemácia que se rompe
        def cel(esfera,sem,jan):
            d=(lambda X,Y,Z:1.52-np.sqrt(X*X+(Y*1.12)**2+Z*Z)+.04*ruido3(X,Y,Z,1.0,sem)) if esfera else (lambda X,Y,Z:disco(X,Y,Z)*1.0+.10*np.exp(-(X*X+Z*Z)*1.0)+.012*ruido3(X,Y,Z,1.2,sem))
            f=lambda X,Y,Z:np.minimum(np.minimum((v:=d(X,Y,Z)),.085-v),-jan(X,Y,Z)+.0); return implicito(f,(-1.75,-1.5,-1.75),(1.75,1.5,1.75),.034,me,6)
        def mero(p,r=.17,s=0): o=bola(r,p,pl,(1.35,1,1),.08,sub=4,semente=s%5); o.rotation_euler=(s,s*1.7,s*.6); bola(r*.55,Vector(p)+Vector((.02,-r*.75,.02)),nu,sub=3)
        with grupo(G,'anel'):
            o=cel(False,2,lambda X,Y,Z:np.minimum(-Y,.98-np.hypot(X-.1,Z)*1.0)+.05*ruido3(X,Y,Z,1.6,5)); L=[o]; a=len(bpy.data.objects)
            an=set(bpy.context.scene.collection.all_objects); tubo([(.1+math.cos(t)*.46,-.10,math.sin(t)*.46) for t in[6.283*k/30 for k in range(30)]],.115,pl,6,fecha=True); bola(.20,(.40,-.20,.36),nu,ondula=.06,sub=4); bola(.36,(.1,-.02,0),vac,(1,.35,1),sub=5); L+=[x for x in bpy.context.scene.collection.all_objects if x not in an]; poe(L,Vector((-3.7,0,0)),(.35,0,.25))
        with grupo(G,'cheia'):
            o=cel(True,3,lambda X,Y,Z:np.minimum(-Y+.1,1.18-np.hypot(X,Z))+.06*ruido3(X,Y,Z,1.6,6)); L=[o]; an=set(bpy.context.scene.collection.all_objects); n=0
            for k,v in enumerate(esfera_pts(52,1)):
                for rr in(.95,.45): 
                    p=v*rr
                    if p.y<.35 and p.y>-.75 and (rr>.5 or k%5==0): mero(p,.19,k); n+=1
            for k in range(14): bola(.055,(R.uniform(-.2,.2),-.78+R.uniform(-.08,.08),R.uniform(-.2,.2)),pg,(1,.8,1.5),.1,sub=2)
            L+=[x for x in bpy.context.scene.collection.all_objects if x not in an]; poe(L,Vector((0,0,0)))
        with grupo(G,'rompe'): o=cel(True,4,lambda X,Y,Z:np.maximum(np.minimum(-Y+.35,1.05-np.hypot(X+.1,Z)),(X*.85+Z*.45-.42))+.26*ruido3(X,Y,Z,1.7,8)); o.location=(3.6,0,0)
        with grupo(G,'soltos'):
            P=[(3.45,-.35,-.35),(3.25,-.3,.25),(3.7,-.3,.10),(3.55,-.2,.65),(4.25,-.5,.35),(4.75,-.4,.75),(4.55,-.45,-.12),(5.15,-.35,.25),(5.35,-.4,1.05),(5.05,-.3,1.45),(5.65,-.35,.62),(5.55,-.3,-.25),(4.6,-.3,1.5)]
            for k,p in enumerate(P): mero(p,.20,k)
        estudio((.8,-16,1.8),(.8,0,0),60); luz((0,-7,3),(.8,0,0),230,(1,.93,.85),4); rende('malaria-hemacias',1400,600,pecas=G)
    else:
        mu=T('mu','#9a2f2c','#f08a74',3,rel=.45,fino=30); mu2=T('mu2','#c04a40','#ffb09a',4,rel=.4); tr=T('tr','#4a5fa8','#b4c4f8',3,rel=.4); fl=T('fl','#7a5aa8','#d4bcf4',4); ki=T('ki','#2f2a6a','#7a72c0',5); am=T('am','#5a7ab8','#c4d8fa',4); co=T('co','#d8a890','#fbe0cc',3); nm=T('nm','#5f3f8c','#b697da',5)
        # fibra do coração em corte, com o ninho de amastigotas; tripomastigotas por fora
        def fib(X,Y,Z): return np.minimum(1.18+.10*np.sin(X*.9+1)-np.hypot(Y*1.0,Z+.12*np.sin(X*.7))+.03*ruido3(X,Y,Z,1.2,4),4.2-np.abs(X))
        ninho=lambda X,Y,Z:1.0-np.sqrt(((X-.2)/1.75)**2+((Y+.55)/1.0)**2+(Z/.82)**2)+.08*ruido3(X,Y,Z,1.1,7)
        implicito(lambda X,Y,Z:np.minimum(np.minimum(fib(X,Y,Z),-ninho(X,Y,Z)),np.maximum(Y+.75+.1*ruido3(X,Y,Z,.9,3),-9)),(-4.2,-1.3,-1.6),(4.2,1.4,1.6),.05,mu,2)
        for k in range(23):
            x=-4.0+k*.36
            if abs(x-.2)<1.95: continue
            for j in range(9): z=-.88+j*.22+.12*math.sin(x*.7)*-1; bola(.125,(x,-.76,z),mu2,(.95,.5,1.12),.10,sub=3,semente=j)
        for x in(-3.0,3.25): bola(.34,(x,-.86,.05),nm,(1.5,.5,.8),.06,sub=5)
        with grupo(G,'ninho'):
            P=[];n=0
            while n<9000 and len(P)<46:
                n+=1; p=Vector((R.uniform(-1.4,1.8),R.uniform(-.72,.0),R.uniform(-.72,.72)))
                if ninho(*[np.array([[[c]]]) for c in p])[0,0,0]*1.0>.14 and all((p-u).length>.33 for u in P): P.append(p)
            for k,p in enumerate(P): bola(.185,p,am,(1.1,1,1),.05,sub=4,semente=k%5); bola(.085,p+Vector((-.05,-.135,.03)),nm,sub=3); tubo([p+Vector((.05,-.165,-.03)),p+Vector((.12,-.165,.05))],.022,ki,3)
        def tripo(c,ang,e,fase):
            c=Vector(c); d=Vector((math.cos(ang),0,math.sin(ang))); n=Vector((-d.z,0,d.x)); S=lambda t:c+(d*(t-.5)*2.6+n*.34*math.sin(t*6.6+fase))*e
            tubo([S(k/16) for k in range(17)],.17*e,tr,7,[.12+1.0*math.sin(math.pi*min(1,(k/16)*.94+.03))**.8 for k in range(17)])
            W=[S(k/22)+n*e*(.20+.13*math.sin(k*1.5))*math.sin(math.pi*min(1,k/20+.05))**.5+Vector((0,-.03,0)) for k in range(23)]
            V=[];Q=[]
            for k in range(23): V+=[S(k/22)+Vector((0,-.02,0)),W[k]]
            for k in range(22): Q.append((2*k,2*k+1,2*k+3,2*k+2))
            m=bpy.data.meshes.new('u'); m.from_pydata(V,[],Q); o=bpy.data.objects.new('u',m); bpy.context.scene.collection.objects.link(o); m.materials.append(fl); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.03*e; s=o.modifiers.new('b','SUBSURF'); s.levels=s.render_levels=2; liso(o)
            E=S(1); tubo(W+[E+(d*.25+n*.12*math.sin(k*.8+fase))*e*(k+1)*.75 for k in range(5)],.030*e,fl,4); bola(.15*e,S(.48)+Vector((0,-.12*e,0)),nm,(1.3,.7,1),sub=4); bola(.075*e,S(.10)+Vector((0,-.06*e,0)),ki,sub=3)
        with grupo(G,'soltos'):
            for a in(((-2.4,-.4,2.15),.25,1.15,0),((1.0,-.5,2.35),-.15,1.2,1.4),((3.5,-.4,1.9),.5,.95,2.6),((-.6,-.5,-2.15),.1,1.1,.7),((2.9,-.4,-2.0),-.35,1.0,2.0)): tripo(*a)
        for z in(-1.32,1.30): tubo([(-4.3+k*.55,.15,z+.10*math.sin(k*.9)) for k in range(17)],.035,co,3)
        estudio((1.0,-15,2.2),(0,0,0),60); luz((0,-7,2),(0,0,0),210,(1,.94,.86),3.5); rende('chagas-coracao',1300,860,pecas=G)
else:
    ect=[T('e0','#3f6fa0','#a8d0f0',3),T('e1','#4a7fb0','#b8dcf6',3)]; mes=[T('m0','#a83a30','#f49a84',3),T('m1','#b84a3a','#fbae96',3)]; end=[T('d0','#b8861c','#ffe08a',3),T('d1','#c8962c','#fff0a4',3)]; bl=[T('b0','#c98a72','#fbd8c4',3),T('b1','#d89a80','#ffe6d4',3)]; nu=T('nu','#6a3f8c','#c09ae0',5); vit=T('vit','#d0a030','#ffeaa0',4); GB={}
    def cel(p,nrm,m,w,h,s,nuc=True):
        """Célula do epitélio: bloco macio virado para fora, com núcleo visível no corte."""
        k=(m.name,s%4); b=GB.get(k) or caixa(1,1,1,(0,0,-50),m,.62,.09,s%4+len(m.name),3); GB[k]=b; o=copia(b,p,e=(w,w,h)); o.rotation_euler=Vector(nrm).to_track_quat('Z','Y').to_euler()
        if nuc: bola(min(w,h)*.27,Vector(p)+Vector((0,-w*.42,0)),nu,(1,.6,1),sub=3)
    def folheto(pts,mat,w,h,sem=0,meio=True):
        """Camada de células ao longo de uma curva (x,z) girada em torno de z: só a metade de trás, com o corte na frente."""
        # `pts`: lista de (raio, z, normal_r, normal_z)
        for i,(r,z,nr,nz) in enumerate(pts):
            n=max(1,int(math.pi*r/(w*.98)))
            for j in range(n+1):
                a=math.pi*j/n if n>0 else 0; p=Vector((math.cos(a)*r,math.sin(a)*r,z)); cel(p,(math.cos(a)*nr,math.sin(a)*nr,nz),mat[(i+j)%2],w*1.04,h,i*3+j+sem,j in(0,n))
    def arco(r0,z0,t0,t1,w,esc=1):
        n=int(abs(t1-t0)*r0/w); return [(r0*math.sin(t0+(t1-t0)*k/n)*esc,z0+r0*math.cos(t0+(t1-t0)*k/n),math.sin(t0+(t1-t0)*k/n),math.cos(t0+(t1-t0)*k/n)) for k in range(n+1)]
    if q=='blastula':
        w=.34; folheto([(r*(1),z,a,b) for r,z,a,b in arco(2.05,0,.08,math.pi*.62,w)],bl,w,.46); w2=.46; folheto(arco(2.0,-.03,math.pi*.66,math.pi*.97,w2),bl,w2,.62,7); 
        for k in range(26): a=R.uniform(.15,math.pi-.15); r=R.uniform(.2,1.5); bola(R.uniform(.03,.07),(math.cos(a)*r,abs(math.sin(a))*r*.6+.2,-1.35+R.uniform(-.1,.4)),vit,sub=2)
        implicito(lambda X,Y,Z:np.minimum(np.minimum((d:=2.12-np.sqrt(X*X+Y*Y+Z*Z)),.12-d),Y-.10),(-2.2,0,-2.2),(2.2,2.2,2.2),.06,bl[0],1); estudio((1.0,-11,2.6),(0,0,0),60); luz((0,-5,2),(0,0,0),170,(1,.95,.88),2.6); rende('blastula-corte',1040,1040)
    elif q=='morula':
        P=esfera_pts(34,1.0)
        for k,v in enumerate(P): bola(.52,v*1.22,bl[k%2],ondula=.05,sub=5,semente=k%6)
        bola(1.2,(0,0,0),bl[0],sub=4); zo=T('zo','#b8a0c8','#f0e4f8',3,alfa=.16,rel=.1); 
        estudio((1.0,-11,2.6),(0,0,0),60); rende('morula',900,900)
    elif q=='gastrula':
        w=.30; folheto(arco(2.35,0,.06,math.pi*.88,w),ect,w,.42)
        # arquêntero: tubo que entra pelo blastóporo, com a mesoderme entre ele e a ectoderme
        cam=[]; zt,zb,ra=.95,-2.05,.92
        for k in range(8): t=.10+(math.pi/2-.10)*k/7; cam.append((ra*math.sin(t),zt-ra*.0+ra*math.cos(t)*.75-.35,math.sin(t),math.cos(t)))
        for k in range(1,10): z=zt-.35-k*.30; cam.append((ra-.02*k,z,1,0))
        with grupo(G,'endoderme'): folheto(cam,end,.29,.36,3)
        with grupo(G,'mesoderme'): folheto([(1.60*math.sin(t),1.60*math.cos(t)*.92-.12,math.sin(t),math.cos(t)) for t in[.75+(2.30-.75)*k/10 for k in range(11)]],mes,.27,.32,5)
        for t in(.0,): pass
        estudio((1.0,-11,2.2),(0,0,0),60); luz((0,-5,1),(0,0,0),180,(1,.95,.88),2.6); rende('gastrula-corte',1040,1040,pecas=G)
    elif q=='neurula':
        # corte transversal: tubo neural, notocorda, somitos, celoma e intestino
        no=T('no','#7a5aa8','#d4bcf4',3); ne=[T('n0','#2f8f88','#a8ece0',3),T('n1','#3a9f96','#bcf6ea',3)]; L=2.4
        def anel(cx,cz,rx,rz,mat,w,h,n,t0=0,t1=6.283,fundo=5,sem=0,nuc=True):
            for d in range(fundo):
                for k in range(n):
                    t=t0+(t1-t0)*(k+.5*(d%2)*0)/n+(0 if t1-t0>6 else (t1-t0)/n/2); p=(cx+rx*math.sin(t),d*w*.95,cz+rz*math.cos(t)); cel(p,(math.sin(t)/rx,0,math.cos(t)/rz),mat[(k+d)%2],w*1.05,h,k+d+sem,nuc and d==0)
        anel(0,0,2.35,2.15,ect,.36,.34,38)
        with grupo(G,'tubo'): anel(0,1.22,.42,.46,ne,.24,.38,13,fundo=7)
        for k in range(1): tubo([(0,-.12,.38),(0,1.0,.38),(0,2.2,.38)],.25,no,8)
        for k in range(12): a=k*2.4; d=.17*(k/12)**.5; bola(.055,(math.cos(a)*d,-.24,.38+math.sin(a)*d),no,sub=2)
        with grupo(G,'mesoderme'):
            for s in(-1,1):
                for (dx,dz) in((0,0),(.30,.05),(.13,.30),(.15,-.26),(-.20,.26),(.44,-.20)):
                    for d in range(5): cel((s*(.86+dx),d*.28,.92+dz),(s*.4,0,1),mes[(d+int(dx*9))%2],.32,.32,d+int(dz*9),d==0)
                anel(s*1.42,-.52,.44,.82,mes,.23,.20,24,fundo=6,sem=4)
        with grupo(G,'intestino'): anel(0,-.82,.62,.62,end,.27,.36,15,fundo=7)
        estudio((1.4,-11,2.2),(0,0,0),60); luz((0,-5,2),(0,0,0),180,(1,.95,.88),2.6); rende('neurula-corte',1100,1020,pecas=G)
