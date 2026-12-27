from kit import *; import sys
q=sys.argv[-1]; R=random.Random(6); limpa()
def fita(P,larg,m,esp=.05):
    """Fita achatada (folha ou hélice) que acompanha os pontos (posição, direção da largura)."""
    vs=[];fs=[]
    for p,w in P: vs+= [p-w*larg/2,p+w*larg/2]
    for i in range(len(P)-1): fs.append((2*i,2*i+1,2*i+3,2*i+2))
    me=bpy.data.meshes.new('f'); me.from_pydata([tuple(v) for v in vs],[],fs); o=bpy.data.objects.new('f',me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=esp; s.offset=0; b=o.modifiers.new('b','BEVEL'); b.width=esp*.45; b.segments=3; u=o.modifiers.new('u','SUBSURF'); u.levels=u.render_levels=1; return liso(o)
def alfa(a,b,m,r=.24,volta=.36,larg=.27):
    a,b=Vector(a),Vector(b); d=(b-a).normalized(); e=d.orthogonal().normalized(); f=d.cross(e); n=int((b-a).length/volta*22); P=[]
    for i in range(n+1): t=6.283*i/22; P.append((a+(b-a)*i/n+(e*math.cos(t)+f*math.sin(t))*r,(d*.96+(e*-math.sin(t)+f*math.cos(t))*-.25).normalized()))
    fita(P,larg,m); return P[0][0],P[-1][0]
def beta(a,b,w,m):
    a,b,w=Vector(a),Vector(b),Vector(w).normalized(); n=26; d=(b-a); u=d.cross(w).normalized(); P=[(a+d*i/n*.8+u*.05*math.sin(i*1.6),w) for i in range(n+1)]; fita(P,.30,m,.06)
    k=[(a+d*(.8+.2*i/8),w*(1-i/8.2)) for i in range(9)]; fita(k,.56,m,.06); return a,b
if q=='cadeia':
    # primária à esquerda; no meio a cadeia vira hélice; à direita, dobrada
    C=[tecido(f'c{i}',a,b,4,.3,.35,verniz=.5) for i,(a,b) in enumerate([('#b5402f','#f59a80'),('#2f6f9c','#92c9ee'),('#c08a1f','#ffdc80'),('#4f8f3f','#b0e09a'),('#7a4a9c','#cda4ea')])]; fio=tecido('fio','#b9a98a','#efe3c8',5,.2,.3)
    P=[Vector((-3.6+i*.40,.0,1.75+.30*math.sin(i*.75))) for i in range(12)]; r=.52
    # a mesma cadeia: esticada em cima, enrolada em hélice à direita e dobrada embaixo
    A=Vector((1.35,0,1.7)); D=(Vector((1.9,0,-1.5))-A); d=D.normalized(); e=Vector((1,0,.17)).normalized(); f=d.cross(e)
    for i in range(38): t=i*6.283/3.6; P.append(A+D*(i/37)+(e*math.cos(t)+f*math.sin(t))*r)
    p=P[-1].copy(); c=Vector((-1.35,.1,-1.0)); n0=len(P)
    for i in range(9): p=P[n0-1].lerp(c+Vector((1.35,0,-.6)),(i+1)/9)+Vector((0,0,-.22*math.sin((i+1)/9*3.14))); P.append(p)
    d=Vector((-1,0,.2))
    for i in range(130):
        k=Vector(((c-p).x/1.55,(c-p).y/1.0,(c-p).z/1.15)); d=(d*.85+Vector((R.gauss(0,.42),R.gauss(0,.42),R.gauss(0,.42)))+k*(.75 if k.length>.95 else .05)).normalized(); q2=p+d*.30
        for _ in range(3):
            for x in P[:-1]:
                if (q2-x).length<.31: q2+=(q2-x).normalized()*(.32-(q2-x).length)
        p=q2; P.append(p)
    tubo(P,.075,fio,3)
    for i,x in enumerate(P): bola(.185,x,C[(i*7+i//3)%5],ondula=.08,sub=3,semente=i)
    estudio((.8,-11,2.4),(0,0,0),60); rende('proteina-cadeia',1180,900)
elif q=='dobrada':
    h=tecido('h','#a8362f','#f08a72',4,.2,.3,verniz=.5); b=tecido('b','#b98a1c','#ffdc78',4,.2,.3,verniz=.5); l=tecido('l','#4a7a4a','#a9d6a0',4,.25,.3,verniz=.4)
    S=[]
    for i,x in enumerate((-.75,-.25,.25,.75)): z=-1 if i%2 else 1; t=.22*(i-1.5); S.append(beta((x-.25*z*t,.1+.10*i,-z*1.0),(x+.25*z*t,-.1+.10*i,z*1.0),(1,t,0),b))
    A=[alfa((-1.45,-.75,1.15),(-1.75,-.55,-1.1),h),alfa((-.55,-1.15,1.2),(.45,-1.2,-1.0),h),alfa((1.5,-.6,-1.2),(1.7,-.35,1.1),h),alfa((.8,1.1,-.8),(-.8,1.0,1.0),h)]
    def laco(p,q,dz,dy=0):
        # alça em arco: sai na direção da peça e volta na direção da seguinte, sem trecho reto
        v=Vector((0,dy,dz)); tubo([p-v*.25,p+v*.35,p.lerp(q,.2)+v*.85,p.lerp(q,.5)+v*1.05,p.lerp(q,.8)+v*.85,q+v*.35,q-v*.08],.095,l,6)
    laco(A[0][1],S[0][0],-.55,-.1); laco(S[0][1],S[1][0],.50); laco(S[1][1],S[2][0],-.50); laco(S[2][1],S[3][0],.50); laco(S[3][1],A[2][0],-.55); laco(A[2][1],A[1][0],.60,-.2); laco(A[1][1],A[3][0],-.60)
    a0=A[0][0]; tubo([a0-Vector((0,0,.15)),a0+Vector((-.05,0,.25)),a0+Vector((-.35,-.05,.55)),a0+Vector((-.75,-.1,.50)),a0+Vector((-.95,-.1,.15))],.095,l,6)
    estudio((1.6,-9,2.2),(0,0,0),60); rende('proteina-dobrada',1160,1000)
elif q=='hemoglobina':
    a=tecido('a','#a5342f','#ec8370',4,.45,.35,fino=16); b=tecido('b','#8f5a2c','#f0c083',4,.45,.35,fino=16); he=tecido('he','#7a1414','#d8392b',4,.25,.3,verniz=.7); fe=tecido('fe','#b9822a','#ffe08f',4,.1,.2,verniz=.9)
    for k,(x,z,m) in enumerate([(-.84,.80,a),(.84,.72,b),(-.80,-.80,b),(.88,-.84,a)]):
        # superfície de proteína: gomos de aminoácidos em vez de pedra
        c=Vector((x,.35*(-1)**k,z)); g=c+Vector((-.22*math.copysign(1,x),-.86,-.05)); S=[p for p in esfera_pts(330,1)]; o=bola(.90,c,m,sub=5)
        v=bola(.44,g,None,(1.05,1.0,.72),.05,sub=5); corta(o,v); bpy.data.objects.remove(v); liso(o); base=bola(.155,(0,0,-50),m,ondula=.12,sub=3,semente=k)
        for p in S:
            w=c+Vector((p.x*.92,p.y*.92,p.z*.88))*(1+.10*noise.noise(p*2.1+Vector((k*3,0,0))))
            if ((w-g).x/.60)**2+((w-g).y/.60)**2+((w-g).z/.46)**2>1: copia(base,w,(R.random()*6,R.random()*6,0),R.uniform(.8,1.25))
        y=g+Vector((0,.20,0))
        for s in range(4): t=s*1.571+.785; bola(.13,y+Vector((math.cos(t)*.21,0,math.sin(t)*.15)),he,(1,.5,.8),.05,sub=4)
        bpy.ops.mesh.primitive_torus_add(major_radius=.24,minor_radius=.05,location=y,rotation=(math.pi/2,0,0)); t=bpy.context.object; t.scale=(1,.72,1); t.data.materials.append(he); liso(t); bola(.10,y+Vector((0,-.07,0)),fe,sub=4)
    estudio((1.3,-9,2.4),(0,0,0),60); rende('hemoglobina',1080,1000)
elif q=='colageno':
    C=[tecido(f'c{i}',x,y,4,.3,.35,verniz=.45) for i,(x,y) in enumerate([('#b5522f','#f7ad80'),('#b98f3a','#f8de9a'),('#8f4a6a','#e3a0bd')])]; fb=tecido('fb','#c9a88f','#f6e4d2',5,.45,.35,veio=('#a07c62',6,.03))
    # molécula em primeiro plano, de três cadeias; atrás, muitas delas lado a lado formando a fibra
    for k in range(3):
        P=[]
        for i in range(130): x=-3.3+i*.046; t=x*2.1+k*2.094; ab=1+max(0,-(x+1.9))*1.0; P.append(Vector((x,-1.35+math.cos(t)*.27*ab,-.95+.16*x+math.sin(t)*.27*ab)))
        tubo(P,.20,C[k],5)
        for i in range(0,130,6): bola(.225,P[i],C[k],ondula=.1,sub=3,semente=i)
    J=[(0,0)]+[(math.cos(j*1.047+a*.52)*.42*a,math.sin(j*1.047+a*.52)*.42*a) for a in(1,2) for j in range(6)]+[(math.cos(j*.5236)*.74,math.sin(j*.5236)*.74) for j in range(12)]
    for j,(y,z) in enumerate(J):
        X=[Vector((-2.2+.55*((j*7)%5)*.5+i*.22,y+.03*math.sin(i*.7+j),.75+z+.16*(i*.22-2.2)+.03*math.cos(i*.6+j))) for i in range(26)]; tubo(X,.19,fb,5,raios=[1+(.10 if (i+(j%2))%5==0 else 0) for i in range(26)])
    estudio((-2.6,-10,2.6),(0,0,0),60); luz((-3,-6,0),(0,-1,-.6),150,(1,.9,.8),1.5); rende('colageno',1300,900)
