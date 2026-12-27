from kit import *
limpa(); R=random.Random(11)
mem=tecido('mem','#c07a86','#f0bdb8',4,.3,.35,veio=('#94545f',7,.035)); cit=tecido('cit','#9a5f63','#d3a094',2.2,.6,.4,fino=22)
def corte(o,y,rot=(.30,0,-.12)):
    c=cubo((9,5,9),(0,0,0)); c.rotation_euler=rot; bpy.context.view_layer.update(); c.location=Vector((0,y,0))+c.matrix_world.to_3x3()@Vector((0,-2.5,0)); corta(o,c); bpy.data.objects.remove(c); return liso(o)
E3=(1.18,1,.94)
a=bola(3.0,m=mem,esc=E3,ondula=.035,sub=6,semente=3); b=bola(2.86,esc=E3,ondula=.035,sub=6,semente=3); corta(a,b); bpy.data.objects.remove(b); corte(a,-.55)
c=bola(2.87,m=cit,esc=E3,ondula=.035,sub=6,semente=3); corte(c,.10)
# plano do corte: base (u,v) e normal, para assentar as organelas sobre ele
from mathutils import Euler
M=Euler((.30,0,-.12)).to_matrix(); O=Vector((0,.10,0)); N=(M@Vector((0,-1,0))); pt=lambda x,z,h=0: O+M@Vector((x,0,z))+N*h
giro=lambda rz=0: (M@Euler((math.pi/2,0,0)).to_matrix()@Euler((0,0,rz)).to_matrix()).to_euler()
# núcleo em corte
ext=tecido('ext','#5f4a86','#a08ac4',5,.35,.2,veio=('#46306b',9,.05)); inn=tecido('int','#7d62a0','#bfa3d6',7,.3,.25); crom=tecido('crom','#8c3560','#d980a0',9,.45,.35,fino=50); nl=tecido('nl','#b0522f','#f0a868',10,.6,.3,fino=30)
nc=pt(.35,.35,.05); r=1.05
for (r1,r2,m) in((r,r*.95,ext),(r*.90,r*.86,inn)):
    x=bola(r1,m=m,sub=6,ondula=.02); y=bola(r2,sub=6,ondula=.02); corta(x,y); bpy.data.objects.remove(y); y=cubo((3,3,3),(1.5,-1.5,1.5)); y.rotation_euler=(0,0,0); corta(x,y); bpy.data.objects.remove(y); liso(x); x.location=nc; x.rotation_euler=(0,0,-.35)
bola(.33,nc+Vector((.12,-.30,.12)),nl,ondula=.16,freq=3)
for i,u in enumerate(esfera_pts(22,.55)):
    q=random.Random(i); p=u.copy(); d=Vector((q.gauss(0,1),q.gauss(0,1),q.gauss(0,1))).normalized(); o=[]
    for k in range(60):
        d=(d+Vector((q.gauss(0,1),q.gauss(0,1),q.gauss(0,1)))*.55).normalized(); n2=p+d*.09
        if n2.length>.80: d=(d-n2.normalized()*1.4).normalized(); n2=p+d*.09
        p=n2; o.append(nc+p)
    tubo(o,.028,crom,3)
bpy.ops.mesh.primitive_torus_add(major_radius=.055,minor_radius=.02,major_segments=20,minor_segments=8); an=liso(bpy.context.object); an.data.materials.append(tecido('po','#d9a55c','#f3d79c',8,.3,.1)); an.location=(0,0,-50)
Rz=Euler((0,0,-.35)).to_matrix(); P=[p for p in esfera_pts(110) if not(p.x>0 and p.y<0 and p.z>0)]; semeia(an,[nc+Rz@(p*r) for p in P],(.95,1.1),1,[Rz@p for p in P])
# retículo rugoso: lâminas que abraçam o núcleo
er=tecido('er','#3f6f8f','#86b4c9',4,.3,.3,veio=('#2b4f68',8,.04)); rib=tecido('rb','#c0603a','#f0a274',9,.4,.2); g=ribossomo(.022,rib)
for k in range(4):
    R0=1.30+k*.20; a0,a1=1.75+.10*k,4.45-.12*k; n=60
    me=bpy.data.meshes.new('er'); V=[];F=[]; na=60; nh=14
    for i in range(na+1):
        t=i/na; a=a0+(a1-a0)*t; rr=R0+.05*math.sin(a*5+k); bor=min(1,min(t,1-t)*9)**.5
        for j in range(nh):
            b=6.283*j/nh; e=.052*(.5+.5*bor)*(1+.6*abs(math.sin(b))**3); hh=.42*bor+.04
            V.append(pt(.35+math.cos(a)*(rr+e*math.cos(b)),.35+math.sin(a)*(rr+e*math.cos(b)),-.06+hh*math.sin(b)))
    for i in range(na):
        for j in range(nh): F.append((i*nh+j,i*nh+(j+1)%nh,(i+1)*nh+(j+1)%nh,(i+1)*nh+j))
    F.append(tuple(range(nh))); F.append(tuple(na*nh+j for j in range(nh)))
    me.from_pydata(V,[],F); o=bpy.data.objects.new('er',me); bpy.context.scene.collection.objects.link(o); me.materials.append(er); me.update()
    import bmesh; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); liso(o)
    q=[(p,n) for p,n in na_face(o,170,k,passo=.075) if n.dot(N)>-.2]; semeia(g,[p for p,_ in q],(.9,1.2),k,[n for _,n in q])
# golgi
gs=[tecido(f'g{i}',a,b,4,.3,.3) for i,(a,b) in enumerate([('#c98a2e','#f2c468'),('#c67b35','#f0b06c'),('#bd6a3c','#eb9d74'),('#a85a4c','#dd8d7c')])]
for i in range(5):
    o=bolsa(.62-.03*abs(i-2),.34,.034,gs[min(i,3)],z=i*.105,curva=.42,onda=.03,sem=i,sub=5); o.location=pt(2.0,-.55,.12); o.rotation_euler=(M@Euler((-.35,.0,0)).to_matrix()@Euler((0,1.05,0)).to_matrix()).to_euler()
vs=tecido('v','#d9a24a','#f8d890',6,.3,.35)
for i in range(16): a=R.uniform(0,6.28); bola(R.uniform(.04,.075),pt(2.05+math.cos(a)*R.uniform(.5,.75),-.55+math.sin(a)*R.uniform(.55,.8),.1),vs,sub=3,ondula=.04)
# mitocôndrias, uma aberta
e1=tecido('e','#b5562f','#e8975f',5,.3,.25,veio=('#8a3a1e',9,.04)); i1=tecido('i','#c9762f','#f3b566',6,.3,.3); c1=tecido('cr','#d98a3d','#ffd08a',7,.35,.35); m1=tecido('mt','#7a2f2a','#b0564a',6,.4,.3)
m=mito(1.0,.34,e1,i1,c1,m1,cristas=9,sub=5); m.location=pt(-1.35,-1.42,.12); m.rotation_euler=(.1,-.25,-.12)
for x,z,ry,s in((-2.35,1.0,1.1,.9),(1.55,1.75,.35,.85),(.65,-1.75,.15,.9),(2.55,.55,1.35,.8),(-1.0,1.95,-.3,.8)):
    m=mito(.8,.25,e1,None,None,None,corte=False,sub=5); m.location=pt(x,z,.06); m.scale=(s,s,s); m.rotation_euler=(0,ry,-.12)
# lisossomos, peroxissomos, vesículas, ribossomos livres, centríolos
li=tecido('li','#a8505a','#e59a94',6,.35,.3); pe=tecido('pe','#4f7a3f','#a3c586',6,.35,.3)
for x,z,r,m in((-2.6,-.35,.2,li),(-.25,-1.95,.17,li),(2.75,-.1,.15,li),(.45,2.05,.16,pe),(-1.75,1.75,.14,pe),(1.45,-1.55,.17,pe),(-2.2,-1.05,.13,pe)): bola(r,pt(x,z,.07),m,ondula=.05,sub=4,semente=x)
L=ribossomo(.03,rib); Q=[]
while len(Q)<230:
    a=R.uniform(0,6.28); k=R.random()**.5; p=(math.cos(a)*3.1*k,math.sin(a)*2.5*k)
    if (p[0]-.35)**2+(p[1]-.35)**2>1.3: Q.append(pt(*p,.015))
semeia(L,Q,(.8,1.2),5)
ct=tecido('ct','#5f8f86','#b0d8cc',8,.2,.3)
for (x,z,rot) in((1.55,.95,(1.2,.3,.2)),(1.78,1.12,(.2,1.2,.4))):
    RM=Euler(rot).to_matrix(); c0=pt(x,z,.16)
    for k in range(9):
        a=6.283*k/9
        for w in(-1,0,1): p=Vector((math.cos(a+w*.13)*(.105+w*.012),math.sin(a+w*.13)*(.105+w*.012),0)); tubo([c0+RM@(p+Vector((0,0,-.17))),c0+RM@(p+Vector((0,0,.17)))],.014,ct,2)
luz(pt(0,0,3.6),(0,0,0),130,(1,.9,.82),3); estudio((1.7,-10.5,5.4),(0,0,0),60,esc=1.15); rende('celula',1200,1000)
