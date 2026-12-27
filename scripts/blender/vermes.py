from kit import *; import sys, numpy as np
# plano corporal: cada camada avança mais que a de fora, como um cabo descascado
q=sys.argv[-1]; R=random.Random(5); limpa()
if q=='chato':
    ec=tecido('ec','#5f7f94','#b9d3dd',3,.5,.35,fino=18,veio=('#3f5a70',8,.04),verniz=.5); mu=tecido('mu','#a5382e','#ec8a72',4,.5,.35,veio=('#7a211c',10,.05)); pq=tecido('pq','#c99a5a','#f3d9a2',4,.45,.45); it=tecido('it','#6a8a3a','#c4dc84',4,.45,.35,verniz=.5); ne=tecido('ne','#d9b33a','#fff0a0',6,.2,.3,verniz=.5); fl=tecido('fl','#7a4a94','#c9a2e0',6,.35,.35,verniz=.5)
    W,H=2.6,.78
    def camada(e,x0,m,interno=False,ruga=.02):
        f=lambda X,Y,Z:np.minimum(np.minimum(1-((np.abs(X)/(W-e))**2.6+(np.abs(Z+.05*np.cos(X))/(H-e*.95))**2)**.5,.0*X+1)*.6+ruga*ruido3(X,Y,Z,2,3),np.minimum(Y-x0+.04*ruido3(X,Y,Z,2,6),3.2-Y)); return implicito(f,(-W-.1,x0-.2,-H-.15),(W+.1,3.3,H+.15),.045,m,2)
    camada(0,0,ec,ruga=.03); camada(.12,-.32,mu); camada(.24,-.60,pq)
    # parênquima maciço: células cheias, sem cavidade
    base=[bola(.115,(0,0,-50-k),pq,ondula=.25,sub=3,semente=k) for k in range(4)]; L=[]
    tr=lambda x,z:(abs(x)/(W-.30))**2.6+(abs(z+.05*math.cos(x))/(H-.30))**2<1
    ramos=[(-1.35,.0,.24),(-.0,-.03,.30),(1.35,.0,.24)]
    for i in range(9000):
        x,z=R.uniform(-W,W),R.uniform(-H,H)
        if tr(x,z) and all(math.hypot(x-a,z-b)>.165 for a,b in L) and all(math.hypot(x-a,z-b)>c+.09 for a,b,c in ramos): L.append((x,z))
    for x,z in L: copia(R.choice(base),(x,-.60+R.uniform(-.03,.03),z),(R.random()*6,R.random()*6,0),R.uniform(.85,1.15))
    for (x,z,r) in ramos:
        P=[(x,y,z) for y in(-.86,-.4,.2,1)]; o=malha(tubo(P,r,it,8)); c=malha(tubo([(a,b-.1,d) for a,b,d in P],r*.58,it,8)); bpy.context.view_layer.update(); corta(o,c); bpy.data.objects.remove(c)
        for k in range(16): a=6.283*k/16; bola(.045,(x+math.cos(a)*r*.78,-.87,z+math.sin(a)*r*.78),it,sub=2)
    for x in(-.68,.68): tubo([(x,y,-.42) for y in(-.95,-.5,.3)],.085,ne,5)
    for x,z in((-1.95,.12),(1.95,.12),(-.70,.30),(.70,.30)): tubo([(x,y,z) for y in(-.80,-.5,0)],.05,fl,4); bola(.095,(x,-.82,z),fl,(1,.8,1),.1,sub=3)
    estudio((2.6,-9.8,3.4),(0,.8,0),60); rende('verme-chato',1360,820)
else:
    cu=tecido('cu','#c9b48c','#fbf0d6',3,.35,.4,verniz=1,rug=.22); hi=tecido('hi','#7f94a8','#cfdde6',4,.4,.35); mu=tecido('mu','#a5382e','#f0937a',5,.55,.35,verniz=.4); it=tecido('it','#7a9440','#d2e494',5,.45,.35,verniz=.5); go=tecido('go','#c98a3a','#ffdd9a',5,.4,.35,verniz=.6); ne=tecido('ne','#7a4a94','#c9a2e0',6,.3,.3)
    def casca(r1,r2,y0,m,s=0): return implicito(lambda X,Y,Z:np.minimum(np.minimum(r1+.02*ruido3(X,Y,Z,2,s)+(.018*np.sin(Y*26) if s==1 else 0)-np.hypot(X,Z),np.hypot(X,Z)-r2),np.minimum(Y-y0+.03*ruido3(X,Y,Z,2,s+4),3.6-Y)),(-1.7,y0-.1,-1.7),(1.7,3.7,1.7),.04,m,2)
    casca(1.55,1.44,.30,cu,1); casca(1.43,1.31,.02,hi,2)
    bola(1.4,(0,3.4,0),hi,(1,.1,1),.05)
    # musculatura só longitudinal, em quatro campos separados pelos cordões
    for k in range(44):
        a=6.283*(k+.5)/44
        if min(abs(((a-b+math.pi)%6.283)-math.pi) for b in(0,1.571,3.1416,4.712))<.13: continue
        o=caixa(.34,2.6,.19,(math.cos(a)*1.15,1.0+R.uniform(-.05,.05),math.sin(a)*1.15),mu,.55,.06,k,4); o.rotation_euler=(0,-a,0)
    for a in(0,1.571,3.1416,4.712): tubo([(math.cos(a)*1.20,y,math.sin(a)*1.20) for y in(-.45,.2,1)],.10,ne,5)
    P=[(.05*math.sin(y),y,-.02) for y in(-1.35,-.8,0,1,2)]; o=malha(tubo(P,.42,it,10)); c=malha(tubo([(a,b-.1,d) for a,b,d in P],.24,it,10)); bpy.context.view_layer.update(); corta(o,c); bpy.data.objects.remove(c)
    for k in range(20): a=6.283*k/20; bola(.075,(math.cos(a)*.33,-1.33,math.sin(a)*.33-.02),it,ondula=.1,sub=3,semente=k)
    for lado in(-1,1): tubo([(lado*(.66+.10*math.sin(t*1.9)),-.95+t*.16,.26*math.cos(t*1.35)*1.5-.05) for t in range(20)],.105,go,6)
    estudio((3.6,-9.5,3.6),(0,.5,0),60); rende('verme-cilindrico',1200,1040)
