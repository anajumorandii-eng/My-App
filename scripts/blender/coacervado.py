from kit import *; import sys, numpy as np
# gota (fronteira entre líquidos) ou vesícula (bicamada de lipídios), abertas na frente
ves='v' in sys.argv; limpa(); R=random.Random(5)
mac=[tecido('m1','#b5642a','#f3b46c',5,.35,.35),tecido('m2','#6a4a9c','#b99ae0',5,.35,.35),tecido('m3','#2f7f78','#93dccb',5,.35,.35)]
if ves:
    cab=tecido('cab','#b8742f','#f4bd78',5,.3,.3,verniz=.5); cau=tecido('cau','#d9b777','#f7e3b4',8,.2,.35); g=bola(.075,(0,0,-50),cab,sub=2); t=malha(tubo([(0,0,0),(.02,.01,-.1),(-.02,0,-.2),(.01,0,-.29)],.019,cau,2)); t.location=(0,0,-50)
    dentro=lambda p:p.y<-.15 and p.z>-.35*abs(p.y)-.35 and (p.x+.1)**2+(p.z-.35)**2<1.75
    P=[p for p in esfera_pts(2600,2) if not dentro(p)]; semeia(g,P,(.95,1.05),1); semeia(t,P,(1,1),1,[p.normalized() for p in P])
    Q=[p for p in esfera_pts(1700,1.36) if not dentro(p*1.47)]; semeia(g,Q,(.95,1.05),2); semeia(t,Q,(1,1),2,[-p.normalized() for p in Q])
    fio=tecido('fio','#b4402f','#f79a7d',5,.3,.35)
    for k in range(7):
        p=Vector((R.uniform(-.6,.6),R.uniform(-.5,.4),R.uniform(-.5,.6))); d=Vector((1,0,0)); W=[]
        for i in range(26):
            W.append(p.copy()); d=(d+Vector((R.gauss(0,.45),R.gauss(0,.45),R.gauss(0,.45)))).normalized(); p=p+d*.13
            if p.length>1.05: p*=1.05/p.length; d=-d
        tubo(W,.045,fio,3)
    for k in range(40):
        p=Vector((R.gauss(0,.45),R.gauss(-.1,.4),R.gauss(0,.45)))
        if p.length<1.1: bola(R.uniform(.06,.13),p,mac[k%3],ondula=.2,sub=3,semente=k)
    estudio((1.4,-9,3.2),(0,0,0),60); luz((0,-4.5,3),(0,0,0),130,(1,.88,.76),1); rende('protocelula',1100,1060)
else:
    gel=tecido('gel','#8f6a3e','#e0b67a',3,.25,.55,verniz=.7)
    f=lambda X,Y,Z:np.minimum(2.0-np.sqrt(X**2*.92+Y**2+Z**2*1.08)+.10*ruido3(X,Y,Z,.7,3),np.sqrt((X+.1)**2+(Y+1.75)**2+(Z-.55)**2)-1.55+.08*ruido3(X,Y,Z,1.6,6))
    implicito(f,(-2.3,-2.3,-2.2),(2.3,2.3,2.2),.05,gel,3)
    for k in range(210):
        p=Vector((R.uniform(-1.5,1.4),R.uniform(-1.5,.4),R.uniform(-.9,1.8)))
        if p.length>1.75 or (p-Vector((-.1,-1.75,.55))).length<.9: continue
        if k%3: bola(R.uniform(.08,.19),p,mac[k%3],ondula=.25,sub=3,semente=k)
        else: d=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized(); tubo([p-d*.28,p+d.orthogonal()*.12,p-d.orthogonal()*.08+d*.2,p+d*.36],.05,mac[0],3)
    for k in range(34): # fora da gota, as mesmas moléculas ficam raras
        n=esfera_pts(34)[k]; bola(R.uniform(.06,.11),n*R.uniform(2.35,3.0),mac[k%3],ondula=.25,sub=3,semente=k)
    for q,r in(((2.35,-.6,-1.5),.55),((-2.3,-.4,1.75),.38)): bola(r,q,gel,ondula=.04,sub=5)
    estudio((1.2,-9,3),(0,0,0),60); luz((0,-4.5,3),(0,0,0),130,(1,.88,.76),1); rende('coacervado',1160,1000)
