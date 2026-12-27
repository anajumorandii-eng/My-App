from kit import *
limpa(); R=random.Random(6); d1=tecido('d1','#b8453f','#f0917f',9,.3,.3); d2=tecido('d2','#c98a2e','#f6cd7c',9,.3,.3); h=[tecido(f'h{i}',a,b,4,.5,.3,fino=16) for i,(a,b) in enumerate([('#4a5f9c','#97abdb'),('#7a4c9a','#bf9adb'),('#3f7f8f','#8fc6d2'),('#5a4aa0','#a89be0')])]
import sys
C=[]
if 'a' in sys.argv:
    nome,tam='cromatina-aberta',(1200,800)
    for i in range(5): t=i/4; C.append((Vector((-3.1+6.2*t,.25*(-1)**i,1.0*math.sin(t*6.0+.4))),Vector((.35*(-1)**i,-.45,1)),0))
    ini,fim_=[Vector((-4.6,.2,-.4)),Vector((-4.1,.2,-.1))],[Vector((4.0,.1,.2)),Vector((4.6,.1,.5))]
else:
    nome,tam='cromatina-compacta',(1200,1000)
    for i in range(24): # solenoide: cerca de seis nucleossomos por volta
        a=i*1.06; C.append((Vector((-1.27+i*.11,math.cos(a)*.86,math.sin(a)*.86)),Vector((1,.35*math.cos(a),.35*math.sin(a))),1))
    ini,fim_=[Vector((-2.1,.9,-.7)),Vector((-1.75,.95,-.4))],[Vector((1.75,.3,.7)),Vector((2.1,.2,1.0))]
cam=list(ini)
for c,ax,_ in C:
    ax=ax.normalized(); u=ax.orthogonal().normalized(); v=ax.cross(u); o=0
    for k in range(8):
        a=6.283*(k%4)/4+.4*(k//4); bola(.155,c+(u*math.cos(a)+v*math.sin(a))*.15+ax*(.1 if k<4 else -.1),h[k%4],ondula=.14,sub=4,semente=k)
    for t in range(41): a=-1.2+t/40*6.283*1.65; cam.append(c+(u*math.cos(a)+v*math.sin(a))*.40+ax*(-.17+.34*t/40))
cam+=fim_
# ligações entre os nucleossomos com curva própria
D=[cam[0]]
for p in cam[1:]:
    a=D[-1]; L=(p-a).length; n=max(1,int(L/.055))
    for i in range(1,n+1): D.append(a.lerp(p,i/n)+Vector((0,0,.10*math.sin(math.pi*i/n)*min(1,L))))
S=D[:]
for _ in range(3): S=[S[0]]+[(S[i-1]+S[i]*2+S[i+1])/4 for i in range(1,len(S)-1)]+[S[-1]]
dna(S,.052,.021,d1,d2,.30,tecido('p','#e8d3b0','#fff0d2',6,.1,.2))
estudio((2.2,-9,3.8),(0,0,0),60); rende(nome,*tam)
