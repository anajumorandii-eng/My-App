from kit import *; import sys, numpy as np
q=sys.argv[-1]; R=random.Random(4); limpa()
cl=tecido('cl','#2f6b26','#86c35a',7,.35,.35,fino=30,verniz=.45)
if q=='corte':
    ep=tecido('ep','#a9bd7c','#e6eec2',3,.3,.45,verniz=.5); cu=tecido('cu','#b9b878','#f2efc0',3,.2,.4,verniz=1,rug=.2); pa=tecido('pa','#5f9a3f','#b5dc86',3,.35,.4,verniz=.4); es=tecido('es','#79a950','#cde6a0',3,.35,.4,verniz=.4); ba=tecido('ba','#8fae5c','#dce9ae',4,.3,.4); xi=tecido('xi','#a8452f','#ee9a76',5,.35,.25,verniz=.4); fo=tecido('fo','#3f6fa0','#9cc8ea',5,.35,.3,verniz=.4); gu=tecido('gu','#4f8a3a','#a5d67c',4,.35,.4,verniz=.5)
    disco=bola(.075,(0,0,-50),cl,(1,1,.55),.08,sub=3)
    Y0,NY=-.9,5; dy=.42; X0=2.55
    def cel(w,d,h,loc,m,s,q=.5,frente=False,n=0):
        """Na face do corte a célula aparece aberta: parede fina e cloroplastos encostados nela."""
        o=caixa(w,d,h,loc,m,q,.06,s,4)
        if frente:
            i=caixa(w-.07,d-.07,h-.07,loc,m,q,.06,s,4); bpy.context.view_layer.update(); corta(o,i); bpy.data.objects.remove(i); c=cubo((w*2,d,h*2),(loc[0],loc[1]-d*.62,loc[2])); corta(o,c); bpy.data.objects.remove(c); liso(o)
        r=random.Random(s*7+1)
        for k in range(n):
            a=6.283*(k+r.random()*.5)/max(1,n)
            if frente: t=r.uniform(-1,1); lado=r.choice((-1,1)); p=Vector((loc[0]+lado*(w/2-.085),loc[1]+r.uniform(.0,d*.35),loc[2]+t*(h/2-.12))); rot=(0,math.pi/2,0)
            else: t=r.uniform(-.85,.85); p=Vector((loc[0]+math.cos(a)*w*.50,loc[1]+math.sin(a)*d*.50,loc[2]+t*h*.42)); rot=(math.pi/2,0,a+math.pi/2)
            copia(disco,p,rot,r.uniform(.85,1.15))
    V=Vector((.75,0,-.28)); s=0
    for j in range(NY):
        y=Y0+j*dy; fr=j==0
        for i in range(9): s+=1; cel(.60,dy+.02,.30,(-2.4+i*.6+(.3 if j%2 else 0)*.4,y,1.40),ep,s,.42,fr)
        for i in range(16):
            s+=1; x=-2.45+i*.327; cel(.31,dy*.86,.98,(x+R.uniform(-.02,.02),y,.74+R.uniform(-.03,.03)),pa,s,.55,fr,11 if fr else (9 if j==NY-1 or i in(0,15) else 3))
        for i in range(24):
            s+=1; x=-2.4+(i%12)*.43+R.uniform(-.09,.09); z=(.02 if i<12 else -.42)+R.uniform(-.09,.09)-(.10 if i<12 else .18)
            if (Vector((x,0,z))-V).length<.62 or (abs(x+1.15)<.42 and z<-.25) or R.random()<.10: continue
            o=bola(.24,(x,y+R.uniform(-.06,.06),z),es,(R.uniform(.9,1.25),.85,R.uniform(.75,1.05)),.30,1.3,4,s)
            for k in range(5): a=R.random()*6.28; copia(disco,Vector((x+math.cos(a)*.25,y-.08-R.random()*.12,z+math.sin(a)*.21)),(math.pi/2,0,a),R.uniform(.7,.95))
        for i in range(9):
            s+=1; x=-2.4+i*.6
            if abs(x+1.15)<.38 and j in(0,1): continue
            cel(.60,dy+.02,.26,(x,y,-1.02),ep,s,.42,fr)
    caixa(5.5,2.25,.10,(0,-.06,1.60),cu,.25,.02,1,5); 
    # estômato na face de baixo, com a câmara de ar por cima
    for sx in(-1,1): o=bola(.17,(-1.15+sx*.17,Y0+.16,-1.02),gu,(.85,1.9,.95),.05,sub=4); [copia(disco,Vector((-1.15+sx*(.17+.05*k),Y0-.12,-1.0+.07*k)),(math.pi/2,0,0),.75) for k in(-1,1)]
    # nervura: xilema em cima, floema embaixo, bainha em volta
    n=15
    for k in range(n): a=6.283*k/n; o=tubo([(V.x+math.cos(a)*.50,y,V.z+math.sin(a)*.50) for y in(-1.12,-.3,.5,1.0)],.105,ba,4)
    for (x,z,r,m) in((-.20,.18,.13,xi),(.10,.24,.15,xi),(.30,.08,.10,xi),(-.02,.02,.10,xi),(-.28,-.02,.075,xi),(.18,-.10,.06,fo),(-.15,-.19,.10,fo),(.08,-.25,.11,fo),(.28,-.20,.075,fo),(-.02,-.34,.06,fo),(-.30,-.22,.06,fo)):
        P=[(V.x+x,y,V.z+z) for y in(-1.22,-.4,.4,1.0)]; o=malha(tubo(P,r,m,5)); c=malha(tubo([(p[0],p[1]-.05,p[2]) for p in P],r*.66,m,5)); 
        bpy.context.view_layer.update(); corta(o,c); bpy.data.objects.remove(c)
    estudio((2.2,-10,2.6),(0,0,.1),60); rende('folha-corte',1300,900)
else:
    # epiderme vista de fora: células em quebra-cabeça e as duas células-guarda
    ab=q=='aberto'; ep=tecido('ep','#7fa35a','#cfe3a0',2.6,.35,.08,fino=26,verniz=.5); gu=tecido('gu','#3f7a30','#97cd6c',4,.35,.45,fino=24,verniz=.6); pr=tecido('pr','#8aa04f','#e3e8a8',5,.3,.35,verniz=.5)
    n=420; x=np.linspace(-2.7,2.7,n); X,Y=np.meshgrid(x,x,indexing='ij'); Wx=X+.24*ruido3(X,Y,X*0,1.6,3,2)+.05*np.sin(Y*11); Wy=Y+.24*ruido3(X,Y,X*0,1.6,9,2)+.05*np.sin(X*11)
    S=[(math.cos(a)*r+.07*(k%3),math.sin(a)*r) for r,m,o in((1.45,6,.3),(2.45,11,.0),(3.4,16,.2)) for k in range(m) for a in[6.283*k/m+o]]
    D=np.sort(np.stack([np.hypot(Wx-a,Wy-b) for a,b in S]),0); d=(D[1]-D[0]); el=np.hypot(X/(.80 if ab else .62),Y/1.02); H=.30*(1-np.exp(-d/.13))+.10*np.minimum(d,.8); b=np.clip((el-.84)/.13,0,1); H=H*b**.6-.30*(1-b)**1.4; r=np.hypot(X,Y)+.10*ruido3(X,Y,X*0,1.2,5,2)
    fora=np.clip((r-2.25)/.22,0,1); H=H-1.1*fora**2.2; ok=(r<2.47); ok&=~(np.hypot(X/(.24 if ab else .02),Y/.62)<1)
    idx=-np.ones(X.shape,int); idx[ok]=np.arange(ok.sum()); V=[(a,c,-e) for a,e,c in zip(X[ok],Y[ok],H[ok])]; V=[(a,-h,e) for a,e,h in zip(X[ok],Y[ok],H[ok])]
    A,B,C,E=idx[:-1,:-1],idx[1:,:-1],idx[1:,1:],idx[:-1,1:]; g=(A>=0)&(B>=0)&(C>=0)&(E>=0); me=bpy.data.meshes.new('e'); me.from_pydata(V,[],np.stack([A[g],B[g],C[g],E[g]],1).tolist()); o=bpy.data.objects.new('e',me); bpy.context.scene.collection.objects.link(o); me.materials.append(ep); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.16; s.offset=-1; liso(o)
    for lado in(-1,1):
        P=[];rr=[]
        for i in range(25): t=i/24*2-1; P.append(Vector((lado*((.44 if ab else .245)*(1-abs(t)**2.4)+.10),-.16-.10*(1-t*t),t*(.86 if ab else .84)))); rr.append((1.0 if ab else .84)*(1-.45*abs(t)**3))
        tubo(P,.27,gu,8,rr); tubo([p+Vector((-lado*(.225 if ab else .20)*(1-abs(i/24*2-1)**3),-.09,0)) for i,p in enumerate(P)][3:-3],.045,pr,4)
        for i in range(26):
            k=R.randint(3,21); a=R.uniform(-1.1,1.1); p=P[k]; u=Vector((math.sin(a)*lado,-math.cos(a),0)); bola(.052,p+u*.243*rr[k],cl,(1,1,1),.08,sub=3,semente=i)
    estudio((1.2,-9.5,2.6),(0,0,0),60); rende('estomato-'+q,1080,1040)
