from kit import *
limpa(); R=random.Random(5); ms=[tecido(f'g{i}',a,b,4,.3,.3,veio=(c,8,.04)) for i,(a,b,c) in enumerate([('#c98a2e','#f2c468','#9a611a'),('#c67b35','#f0b06c','#94541f'),('#bd6a3c','#eb9d74','#8a4526'),('#b25a45','#e38b7a','#7d3a2c'),('#a34d50','#d87d82','#703038')])]
B=[]
for i in range(6):
    w=1.75-.07*abs(i-2); B.append(bolsa(w,1.05,.085,ms[min(i,4)],z=i*.27-.65,curva=.16+.01*i,onda=.07,sem=i+1))
ves=[tecido('v1','#d9a24a','#f8d890',6,.3,.35),tecido('v2','#c2645c','#f0a196',6,.3,.35)]
for i in range(34):
    a=R.uniform(0,6.28); k=R.uniform(1.0,1.32); z=R.uniform(-1.05,1.75); x=math.cos(a)*1.95*k; y=math.sin(a)*1.25*k
    if y<-.9 and abs(x)<1.1 and -.5<z<1: z=R.choice([-1.15,1.75])
    bola(R.uniform(.09,.17),(x,y,z+.12*x*x*.4),ves[z>.5],ondula=.04,sub=4,semente=i)
for i,(x,z) in enumerate([(-1.75,.25),(1.72,.62),(1.62,-.1),(-1.68,.95)]): bola(.16,(x*1.02,-.15,z+.35),ms[min(i+1,4)],ondula=.03,sub=4,semente=i+9)
estudio((2.6,-8.4,3.9),(0,0,.3),66); rende('golgi',1200,960)
