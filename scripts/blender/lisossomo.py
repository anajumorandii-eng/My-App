from kit import *
def compartimento(nome,ext,dentro,fn,semente,vesicula=None):
    limpa(); m=tecido('m',*ext[:2],5,.3,.3,veio=(ext[2],9,.045)); mi=tecido('mi',*dentro,6,.35,.3)
    a=bola(1.6,m=m,ondula=.035,sub=6,semente=semente); b=bola(1.47,ondula=.035,sub=6,semente=semente); corta(a,b); bpy.data.objects.remove(b); c=cubo((4,4,4),(.35,-2.1,2.0),(.25,0,.2)); corta(a,c); liso(a)
    f=bola(1.46,m=mi,ondula=.035,sub=6,semente=semente); f2=cubo((4,4,4),(.35,-1.75,1.62),(.25,0,.2)); corta(f,f2); 
    # miolo escavado: o que sobra é fundo, não tampa
    g=bola(1.15,(.2,-.7,.65),ondula=.06,sub=5); corta(f,g); 
    for x in (c,f2,g): bpy.data.objects.remove(x)
    pt=tecido('pt','#b98a4a','#f0d29a',7,.15,.35); q=bola(.055,(0,0,-50),pt,(1,1,1.7),.06,sub=3); PP=[(p,n) for p,n in na_face(a,1500,semente,passo=.24) if p.length>1.52]; semeia(q,[p for p,_ in PP],(.8,1.2),1,[n for _,n in PP])
    fn(); luz((1,-3.4,3.2),(.1,-.3,.3),110,(1,.86,.76),1.2); estudio((2.2,-7.6,4.8),(0,0,0),62); rende(nome,1100,960)
R=random.Random(9)
def digere():
    en=tecido('en','#3f8f74','#9ce0c2',6,.4,.3,fino=20); fr=[tecido('f1','#c9762f','#f8c583',5,.4,.3),tecido('f2','#7a4c9a','#cda6e6',5,.4,.3),tecido('f3','#b8403f','#f39a8b',5,.4,.3)]
    E=bola(.12,(0,0,-50),en,ondula=.35,freq=1.8,sub=4); c0=Vector((.18,-.62,.5))
    # material que chega inteiro à esquerda e termina em partes pequenas à direita
    for i in range(130):
        t=R.random(); p=c0+Vector((-.85+1.75*t,R.uniform(-.35,.35),R.uniform(-.42,.38)))
        if (p-Vector((.2,-.7,.65))).length>1.02: continue
        bola((.17*(1-t)+.035)*R.uniform(.7,1.15),p,fr[i%3],ondula=.22,freq=2,sub=3,semente=i)
    semeia(E,[c0+Vector((R.uniform(-.8,.85),R.uniform(-.55,.2),R.uniform(-.3,.5))) for _ in range(26)],(.6,1.05),3)
def cristal():
    k=tecido('k','#2f7f8f','#a4e3ea',5,.2,.3,verniz=.7); b=bola(.085,(0,0,-50),k,sub=3); P=[]
    for x in range(-4,5):
        for y in range(-3,4):
            for z in range(-3,4):
                p=Vector((x,y+(.5 if x%2 else 0),z))*.165
                if (p.x/.62)**2+(p.y/.48)**2+(p.z/.46)**2<1: P.append(p+Vector((.12,-.62,.42)))
    semeia(b,P,(.96,1.04),2)
    o=tecido('o','#c0392f','#f58d7d',5,.2,.3,verniz=.5); h=tecido('h','#cfd8df','#ffffff',5,.1,.3,verniz=.5)
    for i in range(26):
        a=R.uniform(0,6.28); r=R.uniform(.72,1.0); p=Vector((.15+math.cos(a)*r,-.75+R.uniform(-.25,.2),.5+math.sin(a)*r*.8))
        if (p-Vector((.2,-.7,.65))).length>1.05: continue
        d=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized(); e=d.orthogonal().normalized()
        for s in(-1,1): bola(.062,p+d*.045*s,o,sub=3); bola(.036,p+d*.075*s+e*.055*s,h,sub=3)
import sys
if 'p' in sys.argv: compartimento('peroxissomo',('#4f7a3f','#a3c586','#345428'),('#3c5a3a','#7da06f'),cristal,4)
else: compartimento('lisossomo',('#a8505a','#e59a94','#74303c'),('#6d2f45','#b0607a'),digere,2)
