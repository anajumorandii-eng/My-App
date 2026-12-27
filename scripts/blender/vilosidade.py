from kit import *
import numpy as np
limpa(); R=random.Random(7)
ep=tecido('ep','#c9655c','#f2a798',5,.22,.35); ep2=tecido('ep2','#d98a72','#f6c4ac',5,.22,.35); cal=tecido('cal','#e0b45c','#f9e6ae',6,.2,.45,verniz=.3); borda=tecido('b','#e9a596','#fbd9ca',9,.3,.4); nuc=tecido('n','#5e2f63','#9a5c96',8,.2,.2)
lam=tecido('lam','#d98f7c','#f3c7b0',5,.35,.35,veio=('#b9614f',7,.03)); art=tecido('art','#a02a2a','#dc5a4c',5,.18,.2,verniz=.4); ven=tecido('ven','#2f4d7c','#6f93bd',5,.18,.2,verniz=.4); lac=tecido('lac','#b3a243','#efe6a0',5,.18,.4,verniz=.35); sub=tecido('sub','#b9604f','#e6a184',4,.4,.3,veio=('#eebfa4',9,.02)); mus=tecido('mus','#8f3630','#c8665a',9,.4,.25)
def celula(m):
    a=bola(1,(0,0,.0),m,(.068,.068,.15),sub=3)
    for v in a.data.vertices:
        x,y,z=v.co; q=max(abs(x),abs(y),1e-6); k=(x*x+y*y)**.5/q; e=1+.10*(k-1); v.co=(x*e,y*e,math.copysign(.15*abs(z/.15)**.62,z))
    b=bola(1,(0,0,.135),borda,(.058,.058,.022),sub=2); bpy.ops.object.select_all(action='DESELECT'); a.select_set(True); b.select_set(True); bpy.context.view_layer.objects.active=a; bpy.ops.object.join(); bpy.ops.object.transform_apply(location=True); a.location=(0,0,-60); return a
C=[celula(ep),celula(ep),celula(ep2),celula(cal)]; N=bola(1,(0,0,-60),nuc,(.036,.03,.055),sub=2)
pele=tecido('pele','#cf6f66','#f4b3a2',3,.22,.4,veio=('#a94a48',15,.035),verniz=.35)
def dedo(cx,cy,alt,r,tomba,sem):
    # vilosidade inteira: superfície contínua, com pregas transversais e o mosaico das células
    H=alt+r
    def f(X,Y,Z):
        q=np.clip(Z/H,0,1); xs=cx+tomba*q**2+.05*np.sin(Z*2+sem); ys=cy+.05*np.cos(Z*1.7+sem); a=np.arctan2(Y-ys,X-xs)
        rr=r*(1.18-.36*q)*(1+.05*np.sin(a*2+sem+Z))+.026*np.sin(Z*11+1.6*np.sin(a+sem)+2.2*ruido3(X,Y,Z,1.2,sem))
        zz=np.clip(Z-(H-r*.85),0,None); return rr-np.sqrt((X-xs)**2+(Y-ys)**2+(zz*rr/(r*.85))**2)+.02*ruido3(X,Y,Z,3,sem)
    implicito(f,(min(cx,cx+tomba)-r*1.4,cy-r*1.4,0),(max(cx,cx+tomba)+r*1.4,cy+r*1.4,H+.1),.03,pele)
    RR=random.Random(sem)
    for i in range(16):
        z=RR.uniform(.4,H-r); t=RR.uniform(3.5,5.9); q=z/H; rr=r*(1.18-.36*q); copia(gob,(cx+tomba*q*q+.05*math.sin(z*2+sem)+math.cos(t)*rr*.955,cy+.05*math.cos(z*1.7+sem)+math.sin(t)*rr*.955,z),(0,0,0),RR.uniform(.8,1.2))
gob=bola(.036,(0,0,-60),cal,(1,1,.8),sub=3)
def vilo(cx,cy,alt,r,corte,tomba=0):
    def eixo(z): return Vector((cx+tomba*(z/alt)**2,cy,z))
    aneis=[]; z=.16
    while z<alt: aneis.append((z,r*(1+.10*math.sin(z*2.3+cx)-.10*(z/alt)),0)); z+=.128
    rt=aneis[-1][1]
    for k in range(1,8): a=(k-.35)*math.pi/2/7.2; aneis.append((alt+rt*math.sin(a),rt*math.cos(a),a))
    aneis.append((alt+rt,0.001,math.pi/2))
    for j,(z,q,a) in enumerate(aneis):
        n=max(1,int(6.283*q/.128))
        for i in range(n):
            t=6.283*(i+(j%2)*.5)/n; d=Vector((math.cos(t)*math.cos(a),math.sin(t)*math.cos(a),math.sin(a)))
            if corte and math.sin(t)*q<-.03: continue
            p=eixo(z)+Vector((math.cos(t)*q,math.sin(t)*q,0)); u=R.random(); b=C[3] if u<.07 else C[R.randrange(3)]
            copia(b,p,d.to_track_quat('Z','Y').to_euler(),R.uniform(.95,1.06)*(1+.22*math.sin(a)))
            if corte and abs(math.sin(t)*q)<.10: copia(N,p-d*.05+Vector((0,-.075,0)),d.to_track_quat('Z','Y').to_euler())
    if corte:
        L=[(eixo(z).x,z,q-.13) for z,q,a in aneis if q>.13]
        def f(X,Y,Z):
            zs=np.array([l[1] for l in L]); xs=np.interp(Z,zs,[l[0] for l in L]); rs=np.interp(Z,zs,[l[2] for l in L]); d=rs-np.sqrt((X-xs)**2+(Y-cy)**2); d=np.minimum(d,(Y-cy-.02)*1.0); d=np.minimum(d,(alt+rt-.16-Z)); d=np.minimum(d,(Z-.02)*3); return d+.03*ruido3(X,Y,Z,3,3)
        implicito(f,(cx-r-.2,cy,0),(cx+r+tomba+.2,cy+r,alt+rt),.035,lam)
        # vasos em relevo na face do corte
        E=lambda z,dx,dy=-.05:tuple(eixo(z)+Vector((dx,dy,0)))
        w=r*.60; tubo([(cx-w*.8,cy-.05,-.62),E(.2,-w),E(alt*.35,-w*.92),E(alt*.7,-w),E(alt+.02,-w*.72),E(alt+rt*.52,-w*.15)],.052,art,raios=[1.2,1.1,1,.95,.8,.6])
        tubo([E(alt+rt*.52,-w*.15),E(alt+rt*.40,w*.45),E(alt*.9,w*.95),E(alt*.6,w*.9),E(alt*.3,w),(cx+w*.8,cy-.05,-.62)],.056,ven,raios=[.6,.75,.9,1,1.1,1.25])
        for i in range(13):
            z=.32+i*(alt-.35)/12; s=R.uniform(-.06,.06); a=E(z,-w*.95); b=E(z+s+.06,w*.92); m1=E(z+R.uniform(.02,.10),-w*.40,-.07-R.uniform(0,.05)); m2=E(z+R.uniform(-.04,.08),w*.38,-.07-R.uniform(0,.05)); tubo([a,m1,((m1[0]+m2[0])/2,cy-.10,(m1[2]+m2[2])/2)],.021,art,3); tubo([((m1[0]+m2[0])/2,cy-.10,(m1[2]+m2[2])/2),m2,b],.021,ven,3)
        tubo([(cx,cy-.03,-.62),E(.3,.0),E(alt*.4,.03),E(alt*.75,-.02),E(alt+rt*.12,.01)],.105,lac,raios=[.55,.85,1.05,.95,.45])
vilo(0,0,2.55,.62,True,.06); dedo(-1.55,.35,1.95,.46,-.34,2); dedo(1.55,.30,2.25,.47,.30,3); dedo(-.82,1.45,2.55,.44,-.22,4); dedo(.80,1.5,2.35,.44,.26,5)
def chao(X,Y,Z):
    e=np.minimum(2.45-np.abs(X),np.minimum(Y+.02,2.2-Y)); topo=.10+.07*ruido3(X,Y,Z,1.3,5)
    for cx,cy in ((0,0),(-1.55,.35),(1.55,.3),(-.82,1.45),(.8,1.5)): topo=topo+.16*np.exp(-((X-cx)**2+(Y-cy)**2)/.42)
    return np.minimum(np.minimum(e*1.4,topo-Z),Z+1.0)+.02*ruido3(X,Y,Z,4,8)
implicito(chao,(-2.6,-.1,-1.1),(2.6,2.4,.5),.04,sub)
# rede da submucosa e musculatura
tubo([(-2.42,-.05,-.50),(-1.2,-.06,-.56),(-.35,-.06,-.62),(0,-.06,-.60),(1.2,-.06,-.52),(2.42,-.05,-.56)],.07,art); tubo([(-2.42,-.05,-.76),(-1,-.06,-.72),(.4,-.06,-.68),(1.3,-.06,-.72),(2.42,-.05,-.80)],.08,ven); tubo([(-2.42,-.04,-.63),(-1,-.045,-.66),(0,-.045,-.65),(1.2,-.045,-.62),(2.42,-.04,-.68)],.05,lac)
for k in range(4): tubo([(-2.4+i*.4,-.0,-.99-k*.075+.012*math.sin(i*1.4+k)) for i in range(13)],.05,mus)
c=cubo((4.9,2.15,.34),(0,1.09,-1.10)); c.data.materials.append(mus); b=c.modifiers.new('b','BEVEL'); b.width=.05; b.segments=4
estudio((1.9,-9.3,3.6),(0,.4,.9),62); rende('vilosidade',1150,1000)
