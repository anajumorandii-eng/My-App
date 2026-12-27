from kit import *; import sys, numpy as np
# mutação gênica: a base trocada no DNA, o quadro de leitura do RNA e a hemoglobina que forma fibras
q=sys.argv[-1]; R=random.Random(5); limpa(); G={}
B={'A':tecido('A','#a8332c','#f08a72',5,.35,.35,verniz=.5),'T':tecido('T','#c98a1f','#ffd887',5,.35,.35,verniz=.5),'U':tecido('U','#c98a1f','#ffd887',5,.35,.35,verniz=.5),'C':tecido('C','#2c659c','#90c6ec',5,.35,.35,verniz=.5),'G':tecido('Gu','#3f8450','#a9dba0',5,.35,.35,verniz=.5)}
fo=tecido('fo','#b98a4a','#f3d9a2',5,.4,.35,fino=26,verniz=.4); fo2=tecido('fo2','#7f6a9c','#cdbde2',5,.4,.35,fino=26,verniz=.4)
def base(p0,p1,m,r=.15):
    """Base nitrogenada: placa oval, mais grossa no meio, do açúcar até o centro do par."""
    p0,p1=Vector(p0),Vector(p1); tubo([p0,p0.lerp(p1,.12),p0.lerp(p1,.5),p0.lerp(p1,.88),p1],r,m,6,[.55,.95,1.12,1.02,.72])
if q=='troca':
    passo=4.5; n=23; dx=.42; rr=1.12
    def fios(x): a=6.283*x/passo+math.pi/2-.24; return [Vector((x,math.cos(t)*rr,math.sin(t)*rr)) for t in(a,a+math.pi+.48)]
    xs=[(-n/2+.5+k)*dx for k in range(n)]
    seq='GATTACCGTACACTTGCAGGTCA'; par={'A':'T','T':'A','C':'G','G':'C'}
    for s,m in((0,fo),(1,fo2)):
        P=[fios(-n/2*dx-.25+k*.14)[s] for k in range(int((n*dx+.5)/.14)+1)]; tubo(P,.115,m,6)
        for x in xs: p=fios(x)[s]; bola(.205,p*1.0+Vector((0,p.y*.05,p.z*.05)),m,ondula=.10,sub=4,semente=int(x*9))
    def degrau(x,l,sobe=0,r=.15):
        a,b=fios(x); d=Vector((0,0,sobe)); c=a.lerp(b,.58 if l in'AG' else .42); g=(b-a).normalized()*.035
        base(a+d,c+d-g,B[l],r); base(b+d,c+d+g,B[par[l]],r)
        for k in(-1,0,1) if l in'CG' else(-1,1): bola(.032,c+d+Vector((k*.075,0,0)),fo,sub=2)
    alvo=11
    for k,x in enumerate(xs):
        if k!=alvo: degrau(x,seq[k])
    with grupo(G,'nova'): degrau(xs[alvo],'T',0,.17)
    with grupo(G,'antiga'): degrau(xs[alvo],'A',2.35,.17)
    estudio((1.6,-13,2.6),(0,0,.6),60); luz((0,-6,3),(0,0,0),170,(1,.95,.88),3); rende('dna-troca',1320,860,pecas=G)
elif q=='falciforme':
    me=tecido('me','#8f1f1c','#e0604c',3,.35,.4,veio=('#6f1412',8,.03),verniz=.45); de=tecido('de','#6b1414','#a93a30',4,.3,.3); hb=tecido('hb','#c43a2c','#ffa084',5,.3,.35,verniz=.5); fi=tecido('fi','#c9722c','#ffd08a',5,.35,.35,verniz=.6)
    def casca(d,lo,hi,abre,esp=.075,passo=.023):
        """Célula oca com janela: `d` é positivo dentro; `abre` positivo onde a frente foi retirada."""
        f=lambda X,Y,Z:np.minimum(np.minimum(d(X,Y,Z),esp-d(X,Y,Z)),-abre(X,Y,Z)-.05*ruido3(X,Y,Z,1.6,5))
        return implicito(f,lo,hi,passo,me,9)
    # hemácia normal: disco bicôncavo, com a hemoglobina solta
    def disco(X,Y,Z):
        r=np.hypot(X,Z)*1; Y=Y*1; t=.47-np.hypot(r-1.24,Y); c=np.where(r<1.24,.15-np.abs(Y),-9); h=np.clip(.5+.5*(t-c)/.22,0,1); return (c*(1-h)+t*h+.22*h*(1-h))/1
    ab=lambda X,Y,Z:np.minimum(-.02-Y,np.minimum(.80-np.abs(np.arctan2(Z,X)+.15),np.hypot(X,Z)-.55)*1.0)
    o1=casca(disco,(-1.8,-.9,-1.8),(1.8,.9,1.8),ab); P=[]; k=0
    while len(P)<330 and k<60000:
        k+=1; p=np.array([R.uniform(-1.7,1.7),R.uniform(-.7,.7),R.uniform(-1.7,1.7)])
        if disco(*[np.array([v]) for v in p])[0]>.13 and all((p-u)@(p-u)>.0225 for u in P): P.append(p)
    b=bola(.082,(0,0,-50),hb,ondula=.16,freq=2.4,sub=3); L1=[copia(b,p,(k,k*2,k*.7)) for k,p in enumerate(P)]
    # hemácia falciforme: a hemoglobina S empilha em fibras e estica a célula
    T=np.linspace(-1,1,70); CX=2.05*np.sin(T*1.12); CZ=2.05*(np.cos(T*1.12)-.62); RT=.62*(1-T**2)**.55+.035
    def foice(X,Y,Z):
        d=np.full(X.shape,-9.,np.float32)
        for x,z,r in zip(CX,CZ,RT): d=np.maximum(d,r-np.sqrt((X-x)**2+(Y*1.15)**2+(Z-z)**2))
        return d
    ab2=lambda X,Y,Z:np.minimum(-.10-Y,1.30-np.hypot(X-.1,Z-.78)*.98)
    o2=casca(foice,(-2.3,-.75,-1.1),(2.3,.75,1.5),ab2); L2=[]
    for i in range(26):
        a=i*2.4; d=.80*(i/26)**.5; oy,oz=math.sin(a)*d,math.cos(a)*d; C=[]
        for t in np.linspace(-.90,.90,26): r=.60*(1-t*t)**.55-.09; rr=2.05+oz*r; C.append((rr*math.sin(t*1.12),oy*r*.85,rr*math.cos(t*1.12)-2.05*.62))
        L2.append(tubo(C,.046,fi,5))
    import mathutils
    def poe(L,loc,rot):
        M=mathutils.Matrix.Translation(loc)@mathutils.Euler(rot).to_matrix().to_4x4()
        bpy.context.view_layer.update()
        for o in L: o.matrix_world=M@o.matrix_world
    poe([o1]+L1,Vector((-2.25,0,0)),(.50,0,.42)); poe([o2]+L2,Vector((2.15,0,-.1)),(.18,-.62,-.10)); G={'normal':[o1]+L1,'foice':[o2]+L2}
    estudio((.4,-12,2.2),(0,0,0),60); luz((0,-6,2),(0,0,0),200,(1,.92,.84),3); rende('hemacia-falciforme',1340,820,pecas=G)
elif q=='quadro':
    cor_aa={'Met':'#7a5aa8','Ala':'#4f9a8c','Tir':'#d07a3a','Gli':'#b8b04a','Asp':'#c44a5a','Leu':'#4a7ab8','Arg':'#8a6a3a'}
    def clara(h): v=[int(h[i:i+2],16) for i in(1,3,5)]; return '#%02x%02x%02x'%tuple(int(c+(255-c)*.55) for c in v)
    AA={k:tecido(k,h,clara(h),4,.35,.35,verniz=.5) for k,h in cor_aa.items()}; tx=tecido('tx','#fff8e8','#ffffff',1,0,.1,verniz=0)
    def letra(t,p,tam):
        c=bpy.data.curves.new('l','FONT'); c.body=t; c.size=tam; c.align_x='CENTER'; c.align_y='CENTER'; c.extrude=.02; o=bpy.data.objects.new('l',c); o.rotation_euler=(math.pi/2,0,0); o.location=p; bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update()
        me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); n=bpy.data.objects.new('l',me); n.matrix_world=o.matrix_world; bpy.context.scene.collection.objects.link(n); bpy.data.objects.remove(o); me.materials.clear(); me.materials.append(tx)
    pit=.78; folga=.30; X=lambda i:(i+.5-6.5)*pit+(i//3)*folga-.45
    def nuc(l,x,z):
        base((x,0,z),(x,0,z+1.05),B[l],.27); bola(.245,(x,0,z-.05),fo,ondula=.1,sub=4,semente=ord(l)); letra(l,(x,-.34,z+.56),.42)
    def fita(x0,x1,z): tubo([(x0+(x1-x0)*k/14,.05,z-.05+.03*math.sin(k)) for k in range(15)],.12,fo,6)
    def amino(nome,c,z):
        x=X(c*3+1); bola(.44,(x,0,z-1.05),AA[nome],(1.25,.85,.9),.07,sub=5,semente=c); letra(nome,(x,-.52,z-1.05),.33)
        for d in(-1,0,1): tubo([(x+d*pit*.95,0,z-.22),(x+d*pit*.55,0,z-.48),(x+d*.12,0,z-.70)],.045,AA[nome],4)
    Z1,Z2=1.65,-1.75
    for i,l in enumerate('AUGGCUUACGGA'): nuc(l,X(i),Z1)
    fita(X(0)-.4,X(11)+.4,Z1)
    for c,a in enumerate(('Met','Ala','Tir','Gli')): amino(a,c,Z1)
    seq='AUGGACUUACGGA'
    for i in range(4): nuc(seq[i],X(i),Z2)
    fita(X(0)-.4,X(4),Z2)
    with grupo(G,'inserida'): nuc('A',X(4),Z2)
    with grupo(G,'resto'):
        for i in range(5,13): nuc(seq[i],X(i),Z2)
        fita(X(5)-.35,X(12)+.4,Z2)
    for c,a in enumerate(('Met','Asp','Leu','Arg')): amino(a,c,Z2)
    estudio((0,-42,4),(0,0,0),62); luz((0,-7,2),(0,0,0),190,(1,.95,.88),4); rende('quadro-leitura',1340,900,pecas=G)
