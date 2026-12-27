from kit import *; import sys, numpy as np
R=random.Random(4); q=sys.argv[-1]; limpa()
if q=='glicogenio':
    a=[tecido('a','#c07a1f','#ffd07a',4,.3,.35,verniz=.5),tecido('b','#b0562b','#f5a978',4,.3,.35,verniz=.5)]; b=[bola(.085,(0,0,-50),x,(1,1,.72),.10,1.6,3) for x in a]; nuc=tecido('n','#4a5f9c','#a5b8ea',5,.4,.35); bola(.42,m=nuc,ondula=.16,sub=5); P=[]
    def ramo(p,d,n,g):
        for i in range(n):
            p=p+d*.145; d=(d+Vector((R.gauss(0,.16),R.gauss(0,.16),R.gauss(0,.16)))+p.normalized()*.09).normalized()
            if any((p-x).length<.115 for x in P[-400:-3]) : continue
            if p.y>.9: return
            P.append(p); copia(b[g%2],p,(R.random()*6,R.random()*6,0))
            if g<4 and i in(4,8): e=d.orthogonal().normalized(); t=R.random()*6.28; ramo(p,(d*.6+(e*math.cos(t)+d.cross(e)*math.sin(t))*.85).normalized(),n-1,g+1)
    for n in esfera_pts(15): 
        if n.y<.6: ramo(n*.42,n,11,0)
    estudio((1,-9,2.6),(0,0,0),60); rende('glicogenio',1060,1060)
elif q=='celulose':
    fib=tecido('f','#5f8038','#c4d98a',5,.5,.35,veio=('#43602a',4,.03)); fi=tecido('fi','#a9b96a','#eef0b8',7,.4,.35); gl=[tecido('g1','#c98a2b','#ffdc90',4,.3,.35,verniz=.55),tecido('g2','#a9702a','#eebf74',4,.3,.35,verniz=.55)]
    B=[bola(.15,(0,0,-50),x,(1.12,.92,.66),.08,1.6,3) for x in gl]
    # três escalas numa peça só: a fibra, as microfibrilas que saem dela e as cadeias de glicose
    f=lambda X,Y,Z:np.minimum.reduce([1.45-np.hypot(Y,Z)+.10*np.sin(9*np.arctan2(Z,Y)+X*1.1)+.08*ruido3(X,Y,Z,1.1,4),X-1.0-.25*ruido3(X,Y,Z,2,6),4.6-X]); implicito(f,(.4,-1.9,-1.9),(4.6,1.9,1.9),.05,fib,2)
    M=[(0,0)]+[(math.cos(k*1.047)*.86,math.sin(k*1.047)*.86) for k in range(6)]
    for j,(y,z) in enumerate(M):
        x0=-.7+.35*(j%3)-.15*j%.3; ab=lambda x:1+max(0,1.1-x)*.17
        tubo([Vector((x0+i*.35,y*ab(x0+i*.35),z*ab(x0+i*.35))) for i in range(8)],.38,fi,6)
        for a in range(7):
            t=a*1.047; o=Vector((0,0,0)) if a==6 else Vector((0,math.cos(t),math.sin(t)))*.27
            for i in range(9-(a*3+j)%4): x=x0-.02-i*.26; copia(B[i%2],Vector((x,y*ab(x),z*ab(x)))+o*(1+.05*i),(math.pi*(i%2),0,0))
    estudio((-4.6,-8,3.6),(1,0,0),60); luz((-4,-5,1),(0,0,0),160,(1,.9,.78),1.5); rende('celulose',1300,960)
elif q=='adiposo':
    me=tecido('me','#c98f3a','#f6d98a',4,.2,.5,verniz=.6,veio=('#a8662c',4,.02)); gt=tecido('gt','#e0a52c','#ffe48a',2,.08,.6,rug=.22,verniz=.9); nu=tecido('nu','#5a4a94','#a797dc',6,.4,.3); vs=tecido('vs','#9c2f2f','#e0705f',5,.3,.3)
    C=[]
    for i in range(4000):
        p=Vector((R.uniform(-2.4,2.4),R.uniform(-.2,1.6),R.uniform(-1.9,1.9))); r=R.uniform(.55,.95)
        if all((p-c).length>(r+s)*.88 for c,s in C) and p.length>1.75: C.append((p,r))
    for k,(p,r) in enumerate(C): bola(r,p,me,ondula=.05,sub=5,semente=k); n=(Vector((R.uniform(-.6,.6),-1,R.uniform(-.6,.6)))).normalized(); bola(r*.24,p+n*r*.97,nu,(1,1,.7),.1,sub=4,semente=k)
    a=bola(1.5,(0,-.55,0),me,ondula=.04,sub=6); b=bola(1.40,(0,-.55,0),ondula=.04,sub=6); corta(a,b); bpy.data.objects.remove(b); c=cubo((3,3,3),(.3,-2.25,1.45),(.2,0,.15)); corta(a,c); liso(a); bola(1.30,(0,-.55,0),gt,ondula=.02,sub=6); bpy.data.objects.remove(c)
    bola(.36,(-1.33,-1.0,-.35),nu,(.55,1,1.2),.1,sub=5)
    tubo([(-3,.6,-1.7),(-1.5,-.3,-1.75),(0,-.5,-1.95),(1.5,-.2,-1.6),(3,.5,-1.8)],.16,vs,6)
    estudio((1.4,-9,3),(0,0,0),60); rende('adiposo',1240,1000)
