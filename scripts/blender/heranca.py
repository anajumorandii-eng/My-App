from kit import *; import sys, numpy as np
# DNA que se copia e se transcreve, genes ligados e livres, X e Y
q=sys.argv[-1]; R=random.Random(8); limpa(); G={}
def T(n,a,b,e=5,**k): return tecido(n,a,b,e,k.pop('rel',.38),k.pop('sss',.35),**{'verniz':.5,**k})
B={'A':T('A','#a8332c','#f08a72'),'T':T('T','#c98a1f','#ffd887'),'U':T('U','#c98a1f','#ffd887'),'C':T('C','#2c659c','#90c6ec'),'G':T('Gu','#3f8450','#a9dba0')}; PAR={'A':'T','T':'A','C':'G','G':'C'}
fo=T('fo','#b98a4a','#f3d9a2',fino=26); fo2=T('fo2','#7f6a9c','#cdbde2',fino=26); nv=T('nv','#2f8f88','#a8ece0',fino=26)
def base(p0,p1,m,r=.15): p0,p1=Vector(p0),Vector(p1); tubo([p0,p0.lerp(p1,.12),p0.lerp(p1,.5),p0.lerp(p1,.88),p1],r,m,5,[.55,.95,1.12,1.02,.72])
def degrau(a,b,l,r=.13,so=None):
    c=a.lerp(b,.58 if l in'AG' else .42); g=(b-a).normalized()*.03
    if so!='b': base(a,c-g,B[l],r)
    if so!='a': base(b,c+g,B[PAR[l]],r)
def cadeia(P,m,g=.11):
    """Esqueleto de açúcar e fosfato: fio contínuo com um nó em cada nucleotídeo."""
    tubo(P,g,m,6)
def nos(P,m,r=.185):
    for i,p in enumerate(P): bola(r,p,m,ondula=.1,sub=4,semente=i%7)
def giro(axe,ac0,passo,r):
    """Duas fitas em torno de um eixo plano (no plano xz), com sulco maior e menor."""
    A=[];Bb=[]; ac=ac0
    for i,p in enumerate(axe):
        t=(axe[min(i+1,len(axe)-1)]-axe[max(0,i-1)]).normalized(); n=Vector((-t.z,0,t.x)); b=Vector((0,-1,0))
        if i: ac+=(p-axe[i-1]).length
        a=6.283*ac/passo+math.pi/2; f=lambda a:p+(n*math.sin(a)+b*math.cos(a))*r
        A.append(f(a)); Bb.append(f(a+math.pi+.48))
    return A,Bb,ac
SEQ='GATTACCGTACACTTGCAGGTCATTGCACGGATCTAAGC'
if q=='replica':
    dx=.40; r=.92; ps=4.4; n=9
    eixo=[Vector((-4.6+k*dx/4,0,0)) for k in range(n*4+1)]; Lm=(len(eixo)-1)*dx/4; A,Bb,_=giro(eixo,-Lm,ps,r)
    for k in range(0,n): degrau(A[k*4],Bb[k*4],SEQ[k])
    nos(A[:n*4:4],fo); nos(Bb[:n*4:4],fo2)
    filhas=[]
    for s in(1,-1):
        E=[]; 
        for k in range(61):
            t=k/60; E.append(Vector((.55+5.0*t,0,s*(.95+1.25*(1-(1-t)**2)))))
        # fase para a fita antiga sair do lado de dentro do garfo
        a,b,_=giro(E,ps*(.0 if s>0 else .5)+.15*ps,ps,r*.92); filhas.append((s,a,b))
    for s,a,b in filhas:
        velho,m,novo=(A,fo,b) if s>0 else (Bb,fo2,b); P=velho+[velho[-1].lerp(a[0],.5)+Vector((0,0,s*.12))]+a; cadeia(P,m); ids=list(range(0,61,5))[:13]
        nos([a[i] for i in ids],m)
        for j,i in enumerate(ids): degrau(a[i],b[i],SEQ[12+j+(7 if s<0 else 0)],so='a')
        with grupo(G,'continua' if s>0 else 'pedacos'):
            for j,i in enumerate(ids): degrau(a[i],b[i],SEQ[12+j+(7 if s<0 else 0)],so='b')
            nos([b[i] for i in ids],nv)
            if s>0: cadeia(b,nv)
            else: cadeia(b[0:18],nv); cadeia(b[23:43],nv); cadeia(b[48:61],nv)
    # helicase: anel aberto na frente, para o garfo aparecer
    he=T('he','#7a4a8a','#d9b0e0',3,veio=('#5f3570',5,.03))
    for k in range(7): a=-.35+k*(math.pi+.7)/6; bola(.52,(-.62,math.sin(a)*1.35,math.cos(a)*1.55),he,(.85,1,1),.14,2,sub=5,semente=k)
    po=T('po','#b5715a','#f8cdb4',3,veio=('#8f4f3c',5,.03))
    for (x,z,rot,sem) in((2.05,1.72,.35,1),(3.6,-2.02,-.2,5)):
        for (dx_,y,dz,rr,ss) in((0,.95,0,.98,0),(-.72,.62,.62,.52,1),(.62,.62,.70,.50,2),(.05,.66,-.95,.54,3)): bola(rr,(x+dx_*math.cos(rot)-dz*math.sin(rot),y+.30,z+dz*math.cos(rot)+dx_*math.sin(rot)),po,(1,.75,1),.10,2,sub=5,semente=sem+ss)
    estudio((.8,-15,2.4),(0,0,0),60); luz((0,-7,3),(0,0,0),200,(1,.95,.88),3.5); rende('dna-replica',1340,860,pecas=G)
elif q=='transcreve':
    ps=4.4; r=.92; dx=.40
    def reta(x0,n,ac): return giro([Vector((x0+k*dx/4,0,.55)) for k in range(n*4+1)],ac,ps,r)
    A1,B1,_=reta(-5.2,7,-7*dx); A2,B2,_=reta(2.4,7,0)
    for k in range(7): degrau(A1[k*4],B1[k*4],SEQ[k])
    for k in range(1,8): degrau(A2[k*4],B2[k*4],SEQ[k+20])
    n=12; X=[-2.05+k*.375 for k in range(n)]; up=lambda x:Vector((x,-.05,.55+1.45*math.cos((x-.0)/3.0*1.35)**.6)); dn=lambda x:Vector((x,-.05,.55-.95*math.cos((x-.0)/3.0*1.35)**.6))
    U=[up(x) for x in X]; D=[dn(x) for x in X]
    cadeia(A1+U+A2,fo); cadeia(B1+D+B2,fo2); nos(A1[:28:4]+U+A2[4::4],fo); nos(B1[:28:4]+D+B2[4::4],fo2)
    molde='TACGGATTCAGC'; RN={'A':'U','T':'A','C':'G','G':'C'}
    for k,x in enumerate(X): base(D[k],D[k]+Vector((0,0,.50)),B[molde[k]],.13); base(U[k],U[k]-Vector((0,0,.46)),B[PAR[molde[k]]],.13)
    with grupo(G,'rna'):
        H=[]; 
        for k in range(3,11): p=D[k]+Vector((0,0,1.08)); H.append(p); base(p,D[k]+Vector((0,0,.55)),B[RN[molde[k]]],.13)
        saida=[Vector(p) for p in((-1.30,-.45,.95),(-1.75,-.95,.25),(-1.95,-1.05,-.65),(-2.35,-.95,-1.45),(-3.05,-.8,-1.95),(-3.85,-.7,-2.05),(-4.6,-.7,-1.80),(-5.2,-.7,-1.95))]
        cadeia(saida[::-1]+H,nv,.12); nos(H,nv)
        for k,l in enumerate('GCAUGGCUAACG'):
            t=k/11*(len(saida)-1); i=min(int(t),len(saida)-2); p=saida[i].lerp(saida[i+1],t-i); d=(saida[i+1]-saida[i]).normalized(); nn=Vector((-d.z,0,d.x)); nn=nn if nn.z<0 or d.z<-.5 and nn.x<0 else -nn; bola(.18,p,nv,ondula=.1,sub=4,semente=k); base(p,p+nn*.55,B[l],.13)
    pm=T('pm','#5f87a8','#cfe6f4',2.4,veio=('#456a88',4,.028)); pi_=T('pi','#3f6484','#8fb8d6',3)
    def f(X,Y,Z):
        d=1-np.sqrt((X/2.95)**2+((Y-.2)/1.9)**2+((Z-.45)/2.35)**2)+.10*ruido3(X,Y,Z,.55,3)+.03*ruido3(X,Y,Z,1.8,5)
        canal=np.sqrt(((Z-.5)/1.75)**2+((Y+.35)/1.45)**2)-1+.06*ruido3(X,Y,Z,1.1,9); return np.minimum(np.minimum(d*2,canal*1.3),Y+.15+.10*ruido3(X,Y,Z,.8,11))
    implicito(f,(-3.2,-.4,-2.3),(3.2,2.3,3.2),.05,pm,3)
    estudio((.9,-15,2.2),(0,0,0),60); luz((0,-7,3),(0,0,0),210,(1,.95,.88),3.5); rende('rna-transcreve',1340,900,pecas=G)
else:
    ve=T('ve','#a32f2c','#f08a78',6,rel=.45); az=T('az','#2f5f94','#8fc0ea',6,rel=.45); vc=T('vc','#b5453a','#f8a590',6,rel=.45); ac_=T('ac','#3f7aa8','#a9d6f2',6,rel=.45); cc=T('cc','#e0c06a','#fff3c4',6); fA=T('fA','#d08a1c','#ffdc84',6); fa=T('fa','#8f7a5a','#efe0c0',6); fB=T('fB','#3f8a50','#b0ecb0',6); fb=T('fb','#5a4a6a','#c8b8dc',6); GOMO={}
    def braco(P,m,r=.125,faixas=(),dens=5):
        """Cromátide em gomos; `faixas` = (início, fim, tecido) marca os genes."""
        C=[]; n=len(P)*dens
        for i in range(n+1):
            t=i/n*(len(P)-1); k=min(int(t),len(P)-2); f=t-k; a,b,c,d=P[max(0,k-1)],P[k],P[k+1],P[min(len(P)-1,k+2)]; C.append(.5*((2*b)+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3))
        for i,p in enumerate(C):
            u=i/n; e=1-.38*max(0,abs(u*2-1)-.84)/.16; mm=m
            for a,b,x in faixas:
                if a<=u<=b: mm=x; e*=1.10
            o=GOMO.get((mm.name,i%4)) or bola(1,(0,0,-50),mm,ondula=.16,freq=2.6,sub=4,semente=i%4+sum(map(ord,mm.name))); GOMO[mm.name,i%4]=o; copia(o,p,(i*1.3,i*2.1,i*.7),r*e)
    def cromo(c,m,H=1,baixo=1.0,faixas=((),()),r=.15,ab=.17,duplo=True):
        """Cromossomo: cromátides irmãs presas no centrômero, braço de cima e de baixo."""
        for j,fx in zip((-1,1) if duplo else (0,),faixas):
            P=[c+Vector((j*(abs(z)*ab+.10*r/.12),-.02,z*(H if z>0 else H*baixo))) for z in(1.0,.68,.34,0,-.34,-.70,-1.0)]; braco(P,m,r,fx)
        bola(r*1.25,c+Vector((0,-.03,0)),cc,(1.1 if duplo else .95,1,.9),.05,sub=4)
    def celula(c,rx,rz=None,seed=1,cor_=('#b56a72','#f2bdb2','#c98f7f','#f6d8c4')):
        """Célula aberta: membrana em corte e o fundo de citoplasma."""
        rz=rz or rx; me=T('me%d'%seed,cor_[0],cor_[1],4,veio=('#8f4a55',7/rx*1.5,.035)); ci=T('ci%d'%seed,cor_[2],cor_[3],2.2,rel=.5,fino=22); k=min(rx,rz)
        a=bola(1,m=me,esc=(rx,k*.8,rz),ondula=.015,sub=6,semente=seed); b=bola(.935,esc=(rx,k*.8,rz),ondula=.015,sub=6,semente=seed); corta(a,b); bpy.data.objects.remove(b); x=cubo((20,10,20),(0,-5-.12*k,0)); corta(a,x); bpy.data.objects.remove(x); liso(a); a.location=c
        o=bola(.93,m=ci,esc=(rx,k*.8,rz),ondula=.015,sub=6,semente=seed); x=cubo((20,10,20),(0,-5+.16*k,0)); corta(o,x); bpy.data.objects.remove(x); liso(o); o.location=c
        RR=random.Random(seed)
        for i in range(int(90*rx*rz**.5)): t=i*2.4; d=.86*(i/(90*rx*rz**.5))**.5; bola(RR.uniform(.018,.042)*k**.4,Vector(c)+Vector((math.cos(t)*d*rx,.16*k,math.sin(t)*d*rz)),ci,sub=2)
    fu=T('fu','#c99a3a','#ffe6a0'); cz=T('cz','#c9822a','#ffd48a')
    def fusos(p,alvos,g=.014):
        for a in alvos: a=Vector(a); m=p.lerp(a,.5); tubo([p,m+Vector((0,.02,(a.z-p.z)*.22)),a],g,fu,3)
    def polo_(p,e=1):
        for j in range(8): a=6.283*j/8; d=Vector((0,math.cos(a),math.sin(a)))*.09*e; tubo([p+d-Vector((.10*e,0,0)),p+d+Vector((.10*e,0,0))],.022*e,cz,3)
        for j,v in enumerate(esfera_pts(20,1)): v=Vector((v.x,v.y*.25,v.z)); tubo([p+v*.12*e,p+v*R.uniform(.35,.6)*e],.010*e,fu,2)
    if q=='ligados':
        FA=lambda m:((.17,.235,m),); 
        with grupo(G,'materno'): cromo(Vector((-.85,0,0)),ve,2.3,1.0,(((.14,.20,fA),(.29,.35,fB)),)*2,.27,.10)
        with grupo(G,'paterno'): cromo(Vector((.85,0,0)),az,2.3,1.0,(((.14,.20,fa),(.29,.35,fb)),)*2,.27,.10)
        estudio((1.0,-12,1.8),(0,0,0),60); luz((0,-6,3),(0,0,0),180,(1,.94,.88),3); rende('genes-ligados',1000,1180,pecas=G)
    elif q=='permuta':
        # as quatro cromátides depois da troca: duas parentais por fora, duas recombinantes por dentro
        for n,x,m,o,g1,g2 in(('ab1',-2.1,ve,None,fA,fB),('rec1',-.70,ve,az,fA,fb),('rec2',.70,az,ve,fa,fB),('ab2',2.1,az,None,fa,fb)):
            with grupo(G,n):
                c=Vector((x,0,0)); P=[c+Vector((.10*math.sin(z*1.3+x),-.02,z*2.3)) for z in(1,.68,.34,0,-.34,-.70,-1)]; fx=((.12,.18,g1),(.33,.39,g2))
                if o: braco(P,o,.27,((0,.095,m),(.095,.12,m),(.12,.18,g1),(.18,.25,m),(.33,.39,g2)))
                else: braco(P,m,.27,fx)
                bola(.32,c+Vector((.10*math.sin(x),-.04,0)),cc,ondula=.05,sub=4)
        estudio((1.0,-12,1.8),(0,0,0),60); luz((0,-6,3),(0,0,0),180,(1,.94,.88),3); rende('genes-permutados',1180,1000,pecas=G)
    elif q=='livres':
        for s,x0 in((1,-2.75),(-1,2.75)):
            c0=Vector((x0,0,0)); celula(c0,2.55,2.05,seed=2 if s>0 else 3); pl=[c0+Vector((l*2.0,-.05,0)) for l in(-1,1)]
            for p in pl: polo_(p)
            for k in range(8): a=6.283*k/8; m=c0+Vector((0,.12,1.35*math.sin(a))); fusos(pl[0],[m]); fusos(pl[1],[m])
            for z,H,bx,inv in((.82,.62,1.1,1),(-.86,.46,.75,s)):
                for l in(-1,1):
                    mm=(ve if H>.5 else vc) if l*inv<0 else (az if H>.5 else ac_); c=c0+Vector((l*.72,-.08,z)); fusos(pl[(l+1)//2],[c+Vector((0,.1,0))],.018)
                    with grupo(G,'esq' if l<0 else 'dir'): cromo(c,mm,H,bx,((),()),.115,.24)
        estudio((.6,-15,1.8),(0,0,0),60); luz((0,-7,3),(0,0,0),220,(1,.94,.88),4); rende('pares-livres',1400,760,pecas=G)
    elif q=='xy':
        pa_=T('pa_','#d8c9a0','#fff8dc',6); sr=T('sr','#3f8a50','#b0ecb0',6); ex=T('ex','#d08a1c','#ffdc84',6); ro=T('ro','#6a4a8a','#c8a8e4',6,rel=.45); r2=T('r2','#523a72','#a888cc',6,rel=.45); tu=T('tu','#2f7f86','#9ce0dc',6,rel=.45); t2=T('t2','#22626a','#74bcc0',6,rel=.45)
        bx=((0,.045,pa_),(.10,.15,r2),(.22,.27,r2),(.36,.40,r2),(.57,.61,r2),(.68,.73,r2),(.80,.86,ex),(.94,1,pa_)); by=((0,.09,pa_),(.17,.26,sr),(.60,.72,t2),(.93,1,pa_))
        with grupo(G,'x'): cromo(Vector((-1.15,0,.35)),ro,1.9,1.42,(bx,bx),.27,.11)
        with grupo(G,'y'): cromo(Vector((1.35,0,.95)),tu,.72,1.55,(by,by),.24,.17)
        estudio((1.0,-12,1.8),(0,0,0),60); luz((0,-6,3),(0,0,0),180,(1,.94,.88),3); rende('par-xy',900,1120,pecas=G)
    elif q=='xfilhos':
        ro=T('ro','#6a4a8a','#c8a8e4',6,rel=.45); ro2=T('ro3','#8a5a9a','#e0bce8',6,rel=.45); tu=T('tu','#2f7f86','#9ce0dc',6,rel=.45); ex=T('ex','#d08a1c','#ffdc84',6)
        fx=((.76,.88,ex),)
        def X(c,m,af,e=1): cromo(c,m,.52*e,1.35,(fx if af else (),)*2,.105*e,.20)
        def Y(c,e=1): cromo(c,tu,.28*e,1.3,((),()),.10*e,.24)
        for i,(x,kids) in enumerate(((-4.2,'nn'),(-1.4,'an'),(1.4,'nY'),(4.2,'aY'))):
            with grupo(G,'f%d'%i):
                c=Vector((x,0,-1.45)); celula(c,1.25,seed=4+i,cor_=('#b56a72','#f2bdb2','#c98f7f','#f6d8c4') if kids!='aY' else ('#b07a2a','#ffd890','#c99a6a','#fbe4c0')); X(c+Vector((-.36,-.12,.08)),ro,kids[0]=='a')
                if kids[1]=='Y': Y(c+Vector((.42,-.12,.12)))
                else: X(c+Vector((.40,-.12,.08)),ro2,False)
        c=Vector((-2.4,0,1.75)); celula(c,1.55,seed=9,cor_=('#a8587a','#f6bcd2','#c98f9f','#fbdcea')); X(c+Vector((-.46,-.12,.08)),ro,False,1.15); X(c+Vector((.50,-.12,.08)),ro,True,1.15)
        c=Vector((2.4,0,1.75)); celula(c,1.55,seed=10,cor_=('#4f7fa5','#bcdcf2','#7f9fb8','#dcecf8')); X(c+Vector((-.46,-.12,.08)),ro2,False,1.15); Y(c+Vector((.54,-.12,.14)),1.15)
        li=T('li','#a88a5a','#ecd8a8')
        for x in(-4.2,-1.4,1.4,4.2): 
            for px in(-2.4,2.4): tubo([(px,.75,.35),(px+(x-px)*.15,.8,.12),(px+(x-px)*.85,.8,-.02),(x,.75,-.32)],.030,li,3)
        estudio((.4,-16,1.6),(0,0,0),60); luz((0,-8,3),(0,0,0),240,(1,.94,.88),4.5); rende('heranca-x',1400,820,pecas=G)
