from kit import *; import sys, numpy as np
q=sys.argv[-1]; R=random.Random(8); limpa()
if q=='xilema':
    # três vasos de xilema abertos, com reforços diferentes de lignina, e o floema ao lado
    pa=tecido('pa','#b5733a','#eebf84',4,.45,.35,fino=22,veio=('#8a5224',7,.04)); li=tecido('li','#8f3f24','#df8a58',5,.45,.25,fino=24,verniz=.4); ag=tecido('ag','#63b0d2','#a4dcf0',1.6,.06,.4,rug=.12,verniz=1); fl=tecido('fl','#4f7f4a','#b2d79c',4,.4,.35); pc=tecido('pc','#c9a24a','#f6e0a0',5,.35,.35); cp=tecido('cp','#6d9a4f','#cfe6a8',4,.35,.4); nu=tecido('nu','#6a4a94','#b79ad6',5,.3,.3)
    def meia(x,y,r,alt,m,esp=.07,giro=0,z0=-2.2,pori=False):
        """Tubo aberto pela frente, com a borda do corte irregular."""
        def f(X,Y,Z):
            e=np.hypot(X-x,Y-y); g=np.minimum(r-e,e-(r-esp)); g=np.minimum(g,np.minimum(Z-z0,z0+alt-Z)); a=(Y-y)+math.tan(giro)*(X-x)+r*.30+.05*ruido3(X,Y,Z,1.5,4); topo=np.minimum(z0+alt-.42-Z,Z-(z0+.35)); g=np.minimum(g,np.maximum(a,-topo*.9))
            if pori: th=np.arctan2(Y-y,X-x)*r; pz=.21; c=np.round((Z)/pz); u=(th+.13*(c%2))/.26; g=np.minimum(g,np.hypot((u-np.round(u))*.26,(Z-c*pz)*1.35)-.055)
            return g
        implicito(f,(x-r-.05,y-r-.05,z0),(x+r+.05,y+r+.05,z0+alt),.028,m,2)
    X=[(-1.75,0,.56,4.4),(-.45,-.05,.66,4.4),(.80,.02,.50,4.4)]
    for i,(x,y,r,h) in enumerate(X): meia(x,y,r,h,pa,pori=i==2)
    def arco(x,y,r,z,m,g=.055,ab=1.05,sobe=0): tubo([(x+math.cos(a)*r,y+math.sin(a)*r,z+sobe*(a+math.pi/2)/6.283) for a in[-math.pi/2+ab+(6.283-2*ab)*k/22 for k in range(23)]],g,m,4)
    for k in range(15): arco(X[0][0],X[0][1],X[0][2]-.10,-2.05+k*.29,li)
    tubo([(X[1][0]+math.cos(t)*(X[1][2]-.11),X[1][1]+math.sin(t)*(X[1][2]-.11),-2.1+4.2*t/(6.283*11)) for t in[6.283*11*k/300 for k in range(301)]],.055,li,4)
    for (x,y,r,h) in X:
        P=[(x+.02*math.sin(k),y+.06,-2.1+k*.21) for k in range(21)]; tubo(P,r*.46,ag,8,[1+.05*math.sin(k*1.3) for k in range(21)])
    # floema: tubo crivado com placas e célula companheira
    meia(2.05,0,.46,4.4,fl)
    for z in(-.75,.75):
        o=bola(.42,(2.05,0,z),pc,(1,1,.13),sub=5)
        for k in range(14): a=k*2.4; rr=.36*(k/14)**.5; c=bola(.045,(2.05+math.cos(a)*rr,math.sin(a)*rr,z),None,(1,1,4),sub=2); bpy.context.view_layer.update(); corta(o,c); bpy.data.objects.remove(c)
        liso(o)
    for k in range(60): bola(R.uniform(.035,.06),(2.05+R.uniform(-.24,.24),R.uniform(-.12,.22),R.uniform(-2,2)),pc,sub=2)
    for k,z in enumerate((-1.45,0,1.45)): o=caixa(.40,.62,1.40,(2.70,.02,z),cp,.5,.08,k); bola(.13,(2.70,-.29,z),nu,(1,.6,1.3),.05,sub=4)
    estudio((1.4,-10,3.6),(0,0,0),60); luz((0,-6,1),(0,0,0),170,(1,.95,.88),3); rende('xilema',1200,1040)
elif q=='raiz':
    # raiz jovem cortada: da epiderme com pelos ao cilindro central em estrela
    ep=tecido('ep','#b98a5a','#eccf9f',4,.4,.4); cx=tecido('cx','#cfae78','#f7e8c4',3,.35,.45,verniz=.35); en=tecido('en','#a8602f','#eeb072',5,.35,.3); pe=tecido('pe','#8fae6a','#d8eab4',4,.3,.35); xi=tecido('xi','#a83c2c','#f08c6e',5,.35,.25,verniz=.5); fl=tecido('fl','#3f6f9f','#a0cbea',5,.35,.3,verniz=.4); pel=tecido('pel','#d9c49c','#fbf1da',4,.2,.5,verniz=.4); fora=tecido('fora','#a87e50','#e2c08c',3,.6,.35,fino=20,veio=('#80592f',6,.04))
    s=0
    def anel(r,n,l,m,alt,h=0,giro=0,q=.6):
        global s
        for k in range(n): s+=1; a=6.283*k/n+giro; o=caixa(l*1.0,alt,6.283*r/n*1.02,(math.cos(a)*r,-.10-h+R.uniform(-.03,.03),math.sin(a)*r),m,q,.09,s,4); o.rotation_euler=(0,-a,0)
    anel(1.86,54,.24,ep,.55,0); r=1.62
    for k,(n,l) in enumerate(((38,.28),(32,.29),(26,.28))): anel(r,n,l,cx,.55,.02*k,k*.3,.72); r-=.262
    anel(.80,28,.15,en,.62,.10); 
    for a in range(4):
        t=a*1.571+.4
        for (d,g) in((.0,.20),(.26,.15),(.45,.105),(.60,.072)): 
            P=[(math.cos(t)*d,y,math.sin(t)*d) for y in(-.62,-.2,.3)]; o=malha(tubo(P,g,xi,5)); c=malha(tubo([(p[0],p[1]-.05,p[2]) for p in P],g*.62,xi,5)); bpy.context.view_layer.update(); corta(o,c); bpy.data.objects.remove(c)
            if not d and a: bpy.data.objects.remove(o)
        t+=.785
        for (d,g,w) in((.42,.115,0),(.58,.085,.22),(.58,.085,-.22)): tubo([(math.cos(t+w)*d,y,math.sin(t+w)*d) for y in(-.60,-.2,.3)],g,fl,5)
    for k in range(40): a=k*2.4; d=.66*(k/40)**.5; bola(.09,(math.cos(a)*d,-.44,math.sin(a)*d),pe,sub=3)
    # o resto da raiz segue para trás, com pelos absorventes
    P=[(0+.0*k,.10+k*.42,.03*math.sin(k)) for k in range(10)]; tubo(P,1.93,fora,14,[1+.02*math.sin(k*2) for k in range(10)])
    for k in range(120):
        a=R.uniform(0,6.283); y=R.uniform(-.1,3.4); L=R.uniform(.7,1.35); d=Vector((math.cos(a),0,math.sin(a))); p=d*1.88+Vector((0,y,0)); w=Vector((R.gauss(0,.25),R.gauss(-.05,.25),R.gauss(0,.25))); tubo([p,p+d*L*.35+w*.1,p+d*L*.7+w*.5,p+d*L+w],.036,pel,3,[1.2,1,.9,.7])
    estudio((4.2,-9.5,3.2),(0,.6,0),60); rende('raiz-corte',1180,1080)
