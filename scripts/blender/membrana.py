from kit import *
limpa(); R=random.Random(8); cab=tecido('cab','#c8803a','#f4be7a',5,.35,.3,verniz=.5); cab2=tecido('cab2','#b56a4a','#eba483',5,.35,.3,verniz=.5); cau=tecido('cau','#d9b777','#f7e3b4',8,.2,.35); pr=tecido('pr','#3f6d9c','#8fb8da',4,.5,.3,fino=18); pr2=tecido('pr2','#7a4c8f','#bd94cf',4,.5,.3,fino=18); col=tecido('col','#d8c23e','#f7eb93',6,.3,.3); gli=tecido('gli','#3f8f5e','#93d3a6',8,.3,.3)
prot=[(-1.65,-1.25,.62),(1.15,-1.2,.66),(2.6,.35,.34),(-.2,.75,.36)]
al=lambda x,y:.09*math.sin(x*1.5+.4)+.07*math.sin(y*2.1+x*.6)
g1=bola(.125,(0,0,-50),cab,sub=3,ondula=.08); g2=bola(.125,(0,0,-50),cab2,sub=3,ondula=.08)
cx=[]
for k in range(3):
    c=tubo([(-.045,0,0),(-.06+.02*k,.01,-.22),(-.03,.03*(k-1),-.42),(-.07,0,-.66)],.026,cau,3); d=tubo([(.045,0,0),(.06,-.01*k,-.2),(.10+.02*k,0,-.42),(.05+.03*k,.02,-.66)],.026,cau,3); c,d=malha(c),malha(d); c.location=d.location=(0,0,-50); cx.append((c,d))
cb=bola(.1,(0,0,-50),col,(.55,.55,2.1),.05,sub=2)
def poe(b,p,rz,inv):
    o=bpy.data.objects.new('l',b.data); o.location=p; o.rotation_euler=(math.pi if inv else 0,0,rz); bpy.context.scene.collection.objects.link(o)
# canal: seis hélices em volta de um poro, abertas pelo corte da frente
def helice(cx,cy,z0,z1,r,mt):
    P=[]
    for i in range(90): t=i/89; a=t*6.283*6.5; P.append((cx+math.cos(a)*r,cy+math.sin(a)*r,z0+(z1-z0)*t))
    tubo(P,.075,mt,4)
CX,CY=-1.65,-1.25
for k in range(8):
    a=6.283*k/8+.39
    if math.sin(a)<-.55: continue
    q=(CX+math.cos(a)*.44,CY+math.sin(a)*.44); helice(*q,-1.02,1.08,.13,pr); bola(.17,(*q,1.10),pr,(1.2,1.2,.7),.12,sub=4,semente=k); bola(.17,(*q,-1.04),pr,(1.2,1.2,.7),.12,sub=4,semente=k+9)
o2=tecido('ion','#2f8f8a','#a5efe2',5,.2,.3,verniz=.6)
for k,(dx,z) in enumerate([(0,1.55),(.16,1.95),(-.22,1.8),(.02,.95),(-.03,.35),(.03,-.25),(0,-.85)]): bola(.105,(CX+dx,CY-.05,z),o2,sub=4)
# bomba: corpo globular, com a bolsa onde o íon se encaixa virada para o corte
a=bola(.72,(1.15,-1.2,.12),pr2,(1,.95,1.75),.17,1.7,6,4); c=bola(.40,(1.15,-1.85,1.0),None,(.85,1.2,1.35),.05,sub=5); corta(a,c); bpy.data.objects.remove(c); liso(a)
for k,(dx,dy,z) in enumerate([(-.13,-.42,.95),(.14,-.42,.86)]): bola(.10,(1.15+dx,-1.2+dy,z),tecido(f'na{k}','#c78a1f','#ffd877',5,.2,.3,verniz=.6),sub=4)
bola(.36,(2.6,.35,al(2.6,.35)+.15),pr,(1,1,3.1),.14,2,5,7); bola(.38,(-.2,.75,.2),pr2,(1,1,2.9),.14,2,5,9)
def acucar(x,y,z,n,s):
    q=random.Random(s); p=Vector((x,y,z)); d=Vector((q.uniform(-.4,.4),q.uniform(-.3,.3),1))
    for k in range(n):
        bola(.075,p,gli,sub=2,ondula=.08,semente=k); p=p+d.normalized()*.135; d+=Vector((q.uniform(-.5,.5),q.uniform(-.5,.5),0))
        if k==2 and n>3: acucar(*(p+Vector((.1,0,0))),3,s+50)
for i,(x,y,z,n) in enumerate([(2.6,.35,1.3,6),(-.2,.75,1.35,6),(1.3,-1.0,1.42,5),(-2.7,.6,.85,5),(-2.6,-.7,.85,4)]): acucar(x,y,z,n,i)
ny=15; nx=27
for j in range(ny):
    for i in range(nx):
        x=(i-(nx-1)/2)*.245+(j%2)*.122+R.uniform(-.025,.025); y=(j-(ny-1)/2)*.212+R.uniform(-.025,.025)
        if any(math.hypot(x-a,y-b)<r+.07 for a,b,r in prot): continue
        z=al(x,y); t=R.random()*6.28; b=g2 if R.random()<.28 else g1
        for inv in(0,1):
            s=-1 if inv else 1; poe(b,(x,y,z+s*.78),t,inv); 
            for q in cx[R.randrange(3)]: poe(q,(x,y,z+s*.70),t,inv)
        if R.random()<.10 and j>0: poe(cb,(x+.12,y+.09,z+.4),t,0)
estudio((3.4,-8.8,4.6),(0,0,.12),58); rende('membrana',1200,800)
