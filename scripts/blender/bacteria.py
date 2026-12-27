from kit import *; import sys, numpy as np
# bactéria com uma janela em degraus: cápsula, parede, membrana e citoplasma
q=sys.argv[-1]; R=random.Random(9); limpa(); dupla=q=='divisao'
M=[tecido('ca','#7d9150','#c3d199',3,.6,.4,fino=18,verniz=.4),tecido('pa','#b9782f','#f1c783',4,.45,.35,veio=('#8a5520',9,.05)),tecido('me','#a83f2c','#ef8f70',5,.35,.3),tecido('ci','#c9a07a','#f3dcbc',2.4,.55,.45,fino=26)]
C=[-1.45,1.45] if dupla else [0]; meia=.62 if dupla else 1.15; n=Vector((0,-.90,.43)).normalized()
def corpo(X,Y,Z):
    d=None
    for c in C:
        e=np.sqrt(np.maximum(np.abs(X-c)-meia,0)**2+Y**2+(Z-.05*np.sin(X*1.2))**2); d=e if d is None else -np.log(np.exp(-9*d)+np.exp(-9*e))/9
    return d
for i,(r1,r2,c) in enumerate(((1.0,.90,.42),(.895,.79,.27),(.785,.715,.13),(.71,-1,-.02))):
    def f(X,Y,Z,r1=r1,r2=r2,c=c,i=i):
        d=corpo(X,Y,Z); g=np.minimum(r1-d,d-r2)
        if dupla and i in(1,2): g=np.maximum(g,np.minimum(r1-d,(.10 if i==1 else .16)-np.abs(X))) if i==1 else np.maximum(g,np.minimum(r1-d,np.minimum(.17-np.abs(X),np.abs(X)-.105)))
        if dupla and i==3: g=np.minimum(g,np.abs(X)-.175)
        s=n.y*Y+n.z*Z+.03*ruido3(X,Y,Z,1.4,i); fica=np.maximum(c-s,(((np.abs(X)/((2.05 if dupla else 1.55)-.09*i))**3+(np.abs(n.z*Y-n.y*Z)/(1.02-.07*i))**3)**(1/3)-1)*.8); return np.minimum(g+(.03*ruido3(X,Y,Z,3,7) if i==0 else 0),fica)
    L=3.4 if dupla else 2.4; implicito(f,(-L,-1.15,-1.2),(L,1.15,1.2),.03,M[i],2)
u=Vector((0,n.z,-n.y)); pt=lambda x,h,a=0:Vector((x,0,0))+u*h+n*(-.02+a)
dn=tecido('dn','#8c2f5c','#e589ae',9,.4,.35,fino=40,verniz=.5); rb=ribossomo(.036,tecido('rb','#2f7f86','#93d6d2',9,.35,.2,verniz=.4)); pl=tecido('pl','#4a4a9c','#a9a8ea',9,.3,.3,verniz=.5)
def nucleoide(cx,w,s):
    # alças superenroladas em volta de um eixo: o cromossomo circular dobrado
    q=random.Random(s*3+1); P=[]; p=Vector((0,0,0)); d=Vector((1,0,0)); w2=w
    for i in range(420):
        d=(d+Vector((q.gauss(0,1),q.gauss(0,1),q.gauss(0,1)))*.36).normalized(); e=Vector((p.x/w2,p.y/.44,p.z/.17))
        if e.length>.72: d=(d-Vector((p.x/w2**2,p.y/.44**2,p.z/.17**2)).normalized()*.55*(e.length)).normalized()
        p=p+d*.062; P.append(pt(cx+p.x,p.y,.17+p.z))
    tubo(P,.027,dn,4,fecha=True)
if dupla: nucleoide(-1.45,.78,1); nucleoide(1.45,.78,4)
else: nucleoide(0,.86,2)
for (x,h) in ([(-2.1,.28),(.85,-.33)] if dupla else [(1.18,.26),(-1.12,-.36)]): tubo([pt(x+.15*math.cos(a*.449),h+.15*math.sin(a*.449),.07+.02*math.sin(a*1.35)) for a in range(14)],.026,pl,3,fecha=True)
Q=[]
while len(Q)<(230 if dupla else 190):
    x=R.uniform(-2.0,2.0) if dupla else R.uniform(-1.36,1.36); h=R.uniform(-.62,.62)
    if dupla and abs(x)<.26: continue
    if (abs(x)/1.42)**3+(abs(h)/.70)**3<(9 if dupla else 1) and all((Vector((x,h))-v).length>.085 for v in Q): Q.append(Vector((x,h)))
for v in Q: copia(rb,pt(v.x,v.y,.0),(R.random()*6,R.random()*6,0),R.uniform(.8,1.25))
# fímbrias e flagelos
fi=tecido('fi','#8f9a63','#d3dbb0',6,.2,.3); L=meia+(1.45 if dupla else 0); h0=malha(tubo([(0,0,0),(.02,0,.12),(-.01,.01,.24),(.03,0,.34)],.013,fi,2)); h0.location=(0,0,-50)
for i in range(330):
    v=esfera_pts(330)[i]; x=v.x*(L+1); xs=max(-L,min(L,x)); w=Vector((x-xs,v.y,v.z)); w=w.normalized() if w.length>.05 else Vector((1,0,0)); p=Vector((xs,0,.05*math.sin(xs*1.2)))+w
    if dupla and abs(xs)<.55: continue
    if p.dot(n)>.36 and abs(p.x)<(2.05 if dupla else 1.55): continue
    copia(h0,p-w*.03,w.to_track_quat('Z','Y').to_euler(),R.uniform(.7,1.2))
fl=tecido('fl','#a9762f','#ecc27c',8,.25,.3,verniz=.4)
for k,(a,s) in enumerate(((.30,1),(-.10,1),(.05,1))[:3 if not dupla else 2]):
    P=[]; 
    for i in range(80): t=i/79; P.append(Vector((L+.93+t*1.35,.3*k-.3+.10*math.cos(t*13+k),a+(k-.6)*.75*t+.20*min(1,t*5)*math.sin(t*12+k*1.7))))
    tubo(P,.034,fl,4)
estudio((1.4,-10,4.3),(0,0,0),60); rende('bacteria-divisao' if dupla else 'bacteria',1340,820)
