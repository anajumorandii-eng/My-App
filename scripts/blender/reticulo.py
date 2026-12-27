from kit import *
limpa(); R=random.Random(2); m=tecido('r','#3f6f8f','#86b4c9',4,.3,.3,veio=('#2b4f68',7,.04)); rib=tecido('rb','#c0603a','#f0a274',9,.4,.2); L=[]
for i in range(5):
    b=bolsa(2.25-.12*abs(i-2),1.15,.10,m,z=i*.42-.85,curva=0,onda=.22,sem=3+i*.12,borda=.75); L.append(b)
# pontes que ligam uma lâmina à outra: o retículo é um espaço só
for i,(x,y) in enumerate([(-1.7,.35),(1.6,-.3),(-1.55,-.45),(1.75,.3)]): bola(.2,(x,y,i*.42-.64),m,(1.1,1,1.6),.04,sub=4,semente=i)
g=ribossomo(.042,rib); P=[]
for i,b in enumerate(L): P+=na_face(b,330,i,passo=.135)
semeia(g,[p for p,_ in P],(.9,1.15),3,[n for _,n in P])
v=tecido('v','#4c86a4','#9fcadb',5,.3,.35)
for i,(x,y,z,r) in enumerate([(2.55,-.35,.95,.2),(2.95,-.1,1.35,.17),(2.75,.3,.45,.15),(2.42,-.65,.15,.14)]): bola(r,(x,y,z),v,ondula=.04,sub=4,semente=i)
estudio((2.4,-8.6,4.3),(.25,0,.05),66); rende('reticulo',1200,900)
