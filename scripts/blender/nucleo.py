from kit import *
s=limpa(); R=random.Random(3)
ext=tecido('ext','#6b4a86','#a884bd',5,.35,.2,veio=('#4f3270',9,.05)); inn=tecido('int','#8a62a0','#c7a3d0',7,.3,.25)
crom=tecido('crom','#a83a66','#eb93ac',9,.45,.35,fino=60); nucl=tecido('nucl','#b0522f','#f0a868',10,.6,.3,fino=30); poro=tecido('poro','#d9a55c','#f3d79c',8,.3,.1); rib=tecido('rib','#b8683a','#e3a06a',8,.3,.1); plasma=tecido('pl','#8f5d86','#b98bb0',5,.25,.35)
corte=((3,3,3),(1.5,-1.5,1.5)) # abre o oitavo da frente
def casca(re,ri,m,sem):
    a=bola(re,m=m,ondula=.02,sub=6,semente=sem); b=bola(ri,ondula=.02,sub=6,semente=sem); corta(a,b); bpy.data.objects.remove(b); c=cubo(*corte); corta(a,c); bpy.data.objects.remove(c); return liso(a)
casca(2.0,1.93,ext,1); casca(1.83,1.76,inn,1)
fora=lambda p: not(p.x>0.02 and p.y<-0.02 and p.z>0.02)
# poros: anel de oito grânulos que atravessa as duas membranas
bpy.ops.mesh.primitive_torus_add(major_radius=.085,minor_radius=.032,major_segments=28,minor_segments=12); an=liso(bpy.context.object); an.data.materials.append(poro); an.location=(0,0,-50)
P=[p for p in esfera_pts(170) if fora(p)]; semeia(an,[p*2.0 for p in P],(.95,1.1),1,P); semeia(an,[p*1.78 for p in P],(.9,1),2,P)
g=bola(.035,(0,0,-50),rib,sub=2,ondula=.1); Q=[p for p in esfera_pts(900) if fora(p) and all((p-q).length>.075 for q in P)]; semeia(g,[p*2.03 for p in Q if noise.noise(p*2.2)>-.05],(.8,1.2),4)
# nucléolo e cromatina
bola(.52,(.38,-.42,.36),nucl,ondula=.16,freq=3.2,sub=6)
def fio(c,raio,n,r,sem,lim):
    q=random.Random(sem); p=Vector(c); d=Vector((q.gauss(0,1),q.gauss(0,1),q.gauss(0,1))).normalized(); out=[]
    for i in range(n):
        d=(d+Vector((q.gauss(0,1),q.gauss(0,1),q.gauss(0,1)))*.55).normalized(); np=p+d*.13
        if np.length>lim: d=(d-np.normalized()*1.4).normalized(); np=p+d*.13
        if (np-Vector((.38,-.42,.36))).length<.6: d=(d+(np-Vector((.38,-.42,.36))).normalized()*1.5).normalized(); np=p+d*.13
        p=np; out.append(p.copy())
    return tubo(out,r,crom,4)
for i in range(34):
    u=esfera_pts(34)[i]; fio(u*1.05,1,105,.03 if i%3 else .05,i,1.66)
luz((2.2,-2.6,2.4),(.2,-.2,.2),70,(1,.8,.7),1.2); estudio((5.3,-7.6,5.1),(0,0,0),68); rende('nucleo')
