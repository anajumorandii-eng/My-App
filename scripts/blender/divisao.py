from kit import *; import sys
# a mesma célula em corte: anáfase da mitose, pareamento e separação dos homólogos na meiose I
q=sys.argv[-1]; R=random.Random(2); limpa()
me=tecido('me','#b56a72','#f2bdb2',4,.35,.35,veio=('#8f4a55',7,.035)); ci=tecido('ci','#c98f7f','#f6d8c4',2.2,.5,.45,fino=22); fu=tecido('fu','#c99a3a','#ffe6a0',5,.15,.4,verniz=.4); cz=tecido('cz','#c9822a','#ffd48a',6,.35,.3,verniz=.5)
az=[tecido('az0','#2f5f94','#8fc0ea',6,.45,.3,verniz=.5),tecido('az1','#3f7aa8','#a9d6f2',6,.45,.3,verniz=.5)]; G={}; ve=[tecido('ve0','#a32f2c','#f08a78',6,.45,.3,verniz=.5),tecido('ve1','#b5453a','#f8a590',6,.45,.3,verniz=.5)]; cc=tecido('cc','#e0c06a','#fff3c4',6,.2,.3,verniz=.6)
E3=(1.42,.95,1.0)
def concha(r1,r2,m,y,s=6):
    a=bola(r1,m=m,esc=E3,ondula=0,sub=s,semente=4); b=bola(r2,esc=E3,ondula=0,sub=s,semente=4); corta(a,b); bpy.data.objects.remove(b); c=cubo((12,6,12),(0,0,0)); c.rotation_euler=(-.10,0,0); c.location=(0,y-3,0); corta(a,c); bpy.data.objects.remove(c); return liso(a)
concha(2.6,2.46,me,-.25); o=bola(2.45,m=ci,esc=E3,ondula=0,sub=6); c=cubo((12,6,12),(0,0,0)); c.rotation_euler=(-.10,0,0); c.location=(0,.30-3,0); corta(o,c); bpy.data.objects.remove(c); liso(o)
for k in range(220):
    a=k*2.4; d=2.25*(k/220)**.5; bola(R.uniform(.025,.06),(math.cos(a)*d*1.42,.30,math.sin(a)*d),ci,sub=2)
mt=tecido('mt','#b5562f','#eda06a',5,.3,.25,veio=('#8a3a1e',9,.04)); vz=tecido('vz','#7a9a5a','#c9dfa0',5,.3,.35,verniz=.5)
for (x,z,g) in((-2.25,1.18,.6),(2.3,1.12,-.5),(-2.25,-1.2,-.6),(2.2,-1.25,.5)): mito(.42,.15,mt,None,None,None,corte=False,sub=5,loc=(x,.20+.09*z,z),rot=(0,g,0))
for (x,z,r) in((-1.75,1.72,.11),(1.7,-1.72,.12),(1.75,1.70,.08),(-1.7,-1.70,.09)): bola(r,(x,.20+.09*z,z),vz,sub=4)
polo=[Vector((-2.65,.05,0)),Vector((2.65,.05,0))]
for p in polo:
    for k,ro in enumerate(((0,0,.3),(math.pi/2,0,.3))): 
        for j in range(9): a=6.283*j/9; e=.11; d=Vector((0,math.cos(a)*e,math.sin(a)*e)) if k==0 else Vector((math.cos(a)*e,0,math.sin(a)*e)); w=Vector((.13,0,0)) if k==0 else Vector((0,.13,0)); tubo([p+d-w,p+d+w],.026,cz,3)
    for j in range(26):
        v=esfera_pts(26,1)[j]; L=R.uniform(.45,.8); 
        v=Vector((v.x,v.y*.25,v.z)); tubo([p+v*.16,p+v*L*.6,p+v*L+Vector((0,0,.03))],.013,fu,2)
def fuso(p,alvo,g=.020): m=(p+alvo)/2; tubo([p,p.lerp(alvo,.35)+Vector((0,0,(m.z)*.35)),p.lerp(alvo,.7)+Vector((0,0,alvo.z*.18)),alvo],g,fu,3)
for k in range(12):
    a=6.283*k/12; m=Vector((0,-.02+.09*math.cos(a),1.45*math.sin(a))); tubo([polo[0],polo[0].lerp(m,.5)+Vector((0,.03,m.z*.22)),m,polo[1].lerp(m,.5)+Vector((0,.03,m.z*.22)),polo[1]],.016,fu,3)
GOMO={}
def braco(P,m,r=.125,troca=None,sem=0):
    """Cromátide: fibra compactada, em gomos; `troca` = (a partir de qual ponto, outro tecido)."""
    C=[]; n=len(P)*5
    for i in range(n+1):
        t=i/n*(len(P)-1); k=min(int(t),len(P)-2); f=t-k; a,b,c,d=P[max(0,k-1)],P[k],P[k+1],P[min(len(P)-1,k+2)]; C.append(.5*((2*b)+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3))
    for i,p in enumerate(C):
        u=i/n; e=1-.35*max(0,abs(u*2-1)-.82)/.18; mm=troca[1] if troca and u>troca[0] else m
        b=GOMO.setdefault((mm.name,i%4),None) or bola(1,(0,0,-50),mm,ondula=.16,freq=2.6,sub=3,semente=i%4+sum(map(ord,mm.name))); GOMO[mm.name,i%4]=b; copia(b,p,(i*1.3,i*2.1,i*.7),r*e)
def cromatide_v(c,lado,m,esc,sem):
    """Anáfase: o centrômero vai na frente e os braços ficam para trás."""
    esc*=1.12
    P=[c+Vector((-lado*x*esc,y*.0+.03*math.sin(z*9),z*esc)) for x,y,z in((.80,0,.42),(.52,0,.34),(.22,0,.20),(0,0,0),(.24,0,-.18),(.46,0,-.27),(.62,0,-.32))]; braco(P,m,.115*esc**.5,None,sem); bola(.125,c,cc,sub=4,ondula=.05)
if q=='mitose':
    for i,(z,m,e) in enumerate(((1.30,ve[0],1.0),(.42,az[0],1.0),(-.45,ve[1],.76),(-1.22,az[1],.76))):
        for l in(-1,1):
            c=Vector((l*1.12,-.10+.05*i,z*.92)); fuso(polo[(l+1)//2],Vector((l*.1,c.y+.1,c.z)))
            with grupo(G,'esq' if l<0 else 'dir'): cromatide_v(c,l,m,e*.78,i*9+l)
    nome='mitose-anafase'
else:
    def homologo(c,x,m,esc,lado,sem,outro=None,k=1):
        """Cromossomo duplicado: duas cromátides irmãs presas no centrômero."""
        e2=esc**.4
        for j in(-1,1):
            interna=(j==lado); P=[]
            for z in(.95,.66,.36,0,-.34,-.70,-1.05):
                a=abs(z)*.17+.10; cruz=0
                if interna and outro and z<-.3: cruz=lado*k*.30*min(1,(-z-.3)/.35)
                P.append(c+Vector((x+j*a+cruz,-.02-.06*(interna and z<-.3)*lado,z*esc)))
            braco(P,m,.118*e2,(.80,outro) if interna and outro else None,sem+j)
        bola(.15,c+Vector((x,-.03,0)),cc,(1.1,1,.9),.05,sub=4)
    if q=='pares':
        for i,(z,e,s) in enumerate(((1.02,1.0,.25),(-1.10,.78,.25))):
            c=Vector((0,-.05,z)); fuso(polo[0],c+Vector((-.42,.1,0))); fuso(polo[1],c+Vector((.42,.1,0)))
            with grupo(G,'esq'): homologo(c,-.40,ve[i],e,1,i*20,az[i])
            with grupo(G,'dir'): homologo(c,.40,az[i],e,-1,i*20+7,ve[i])
        nome='meiose-pares'
    elif q=='nao':
        # o par de cima se separa; o de baixo vai inteiro para o mesmo polo
        for l,m,o in((-1,ve[0],az[0]),(1,az[0],ve[0])):
            c=Vector((l*1.15,-.05,1.12*.85)); fuso(polo[(l+1)//2],Vector((l*.2,.15,c.z)))
            with grupo(G,'esq' if l<0 else 'dir'): homologo(c,0,m,.92,-l,l,o,0)
        for x,m in((.72,az[1]),(1.62,ve[1])):
            c=Vector((x,-.05,-1.0)); fuso(polo[1],Vector((x,.15,c.z)))
            with grupo(G,'par'): homologo(c,0,m,.72,1,int(x*20),None,0)
        nome='nao-disjuncao'
    else:
        for i,(z,e) in enumerate(((1.12,1.0),(-1.18,.78))):
            for l,m,o in((-1,ve[i] if i==0 else az[i],az[i] if i==0 else ve[i]),(1,az[i] if i==0 else ve[i],ve[i] if i==0 else az[i])):
                c=Vector((l*1.15,-.05,z*.85)); fuso(polo[(l+1)//2],Vector((l*.2,.15,c.z)))
                with grupo(G,'esq' if l<0 else 'dir'): homologo(c,0,m,e*.92,-l,i*20+l,o,0)
        nome='meiose-separa'
estudio((1.2,-10,2.4),(0,0,0),60); luz((0,-5,3),(0,0,0),150,(1,.93,.86),3); rende(nome,1300,960,pecas=G)
