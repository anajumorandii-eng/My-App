from kit import *
limpa(); R=random.Random(8); cab=tecido('cab','#c9762f','#f7c27c',5,.35,.3,verniz=.4); cau=tecido('cau','#d9b777','#f7e3b4',8,.2,.35)
g=bola(.095,(0,0,-50),cab,sub=3,ondula=.08); T=malha(tubo([(0,0,0),(.02,.01,-.2),(-.015,0,-.4)],.03,cau,3)); T.location=(0,0,-50)
P=[(-3.1,-.45,.70,'#3f6d9c','#8fb8da'),(-1.45,-.45,.58,'#3f8f5e','#9bd9ae'),(.15,-.45,.60,'#7a4c8f','#c49ad6')]
cor2=[]
for i,(x,y,r,a,b) in enumerate(P):
    m=tecido(f'p{i}',a,b,3.4,.6,.3,fino=16); bola(r*.86,(x,y,.05),m,(1,.95,1.42),.17,2.2,6,i+2)
    if i==0: bola(.42,(x-.38,y,-1.0),m,(.9,.9,1.7),.2,2.4,5,8)
    else: bola(.34,(x+.1,y,-.62),m,(1.05,.95,.8),.2,2.4,5,i+12)
# transportadores móveis: ubiquinona dentro da membrana, citocromo c do lado de fora
bola(.16,(-2.30,-.86,.05),tecido('q','#d8b22e','#fbe88f',6,.3,.3),ondula=.15,sub=4); bola(.21,(-.62,-.5,.90),tecido('cc','#c0392f','#f39080',5,.5,.3),ondula=.2,sub=5)
# ATP sintase: anel c na membrana, haste e seis lóbulos
a=tecido('s1','#b0562f','#f0a06a',3.4,.5,.3,fino=16); b=tecido('s2','#c99a2e','#f8dc88',3.4,.5,.3,fino=16); h=tecido('s3','#5f7f9a','#b5cfe2',4,.5,.3); X=2.35
for k in range(10): t=6.283*k/10; bola(.17,(X+math.cos(t)*.36,math.sin(t)*.36-.45,.02),b,(.85,.85,3.4),.08,sub=4,semente=k)
Y=-.45; tubo([(X,Y,-.4),(X+.03,Y,-.9),(X,Y,-1.75)],.12,h); bola(.23,(X+.02,Y,-.66),h,(1.2,1.1,.8),.15,sub=4)
for k in range(6): t=6.283*k/6+.3; bola(.40,(X+math.cos(t)*.42,Y+math.sin(t)*.42,-1.62),(a,b)[k%2],(.92,.92,1.45),.13,2.3,5,k)
tubo([(X+.66,Y,.35),(X+.86,Y,-.3),(X+1.02,Y,-1.0),(X+.86,Y,-2.0),(X+.4,Y,-2.28)],.065,h)
bola(.34,(X+.66,Y,.02),h,(.8,.9,1.9),.12,sub=5)
nx,ny=46,9
for j in range(ny):
    for i in range(nx):
        x=(i-(nx-1)/2)*.19+(j%2)*.095+R.uniform(-.02,.02); y=(j-(ny-1)/2)*.17+R.uniform(-.02,.02)
        if any(math.hypot(x-p[0],y-p[1])<p[2]*.92 for p in P) or math.hypot(x-X,y+.45)<.56 or math.hypot(x-X-.66,y+.45)<.30: continue
        z=.05*math.sin(x*1.4)
        for s in(1,-1): copia(g,(x,y,z+s*.50),(0,0,R.random()*6)); copia(T,(x,y,z+s*.44),(0 if s>0 else math.pi,0,R.random()*6))
# prótons no lado de fora, em maior número que na matriz
pr=tecido('pr','#c23a34','#ff9a86',5,.2,.3,verniz=.5)
for i in range(46): bola(.062,(R.uniform(-3.9,3.6),R.uniform(-.6,.6),R.uniform(.95,1.75)),pr,sub=3)
for i in range(7): bola(.062,(R.uniform(-3.4,1.2),R.uniform(-.6,.3),R.uniform(-2.0,-1.1)),pr,sub=3)
estudio((1.6,-10,3.2),(-.1,0,-.3),58); rende('crista',1200,700)
