from kit import *
limpa(); R=random.Random(4); rna=tecido('rna','#c9443f','#f08d7a',8,.3,.3); g=tecido('g','#5b7fa8','#a5c3de',3.2,.7,.25,fino=14); pq=tecido('pq','#8a6a4a','#d6b48c',3.2,.7,.25,fino=14); aa=[tecido(f'a{i}',a,b,5,.2,.35) for i,(a,b) in enumerate([('#d99a2b','#ffd883'),('#3f9a6a','#97dbb2'),('#a24a90','#e2a0d4')])]
f=lambda x:Vector((x,.16*math.sin(x*1.3),.22*math.sin(x*.9)+.05)); tubo([f(-4.1+i*.2) for i in range(42)],.06,rna)
for i in range(120): bola(.052,f(-4.0+i*.067)+Vector((0,-.075,.02)),aa[0] if i%3==0 else rna,sub=2)
G=bola(.74,(0,0,-50),g,(1.12,.95,.95),.24,2.4,6,2); P=bola(.55,(0,0,-50),pq,(1.3,.95,.62),.24,2.4,6,5)
for k,x in enumerate((-2.9,-1.2,.55,2.35)):
    p=f(x); copia(G,p+Vector((0,.12,.50)),(0,.12*k,.5*k)); copia(P,p+Vector((0,.05,-.36)),(0,0,.4*k))
    q=random.Random(k+3); c=p+Vector((.12,-.1,1.22)); d=Vector((.1,-.15,1)); n=4+k*8
    for i in range(n):
        bola(.105,c,aa[q.randrange(3)],sub=3,ondula=.05,semente=i); d=(d+Vector((q.gauss(0,.8),q.gauss(0,.5),q.gauss(0,.55) if i>4 else .4))).normalized()
        if (c-(p+Vector((.1,-.1,1.9)))).length>.62 and i>5: d=((p+Vector((.1,-.1,1.9)))-c).normalized()
        c=c+d*.185
estudio((1.6,-9,3.2),(0,0,.6),60); rende('ribossomos',1200,640)
