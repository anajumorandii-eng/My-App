from kit import *; import sys, numpy as np
# antígenos do sistema ABO: a cadeia H é a mesma; A e B diferem só no açúcar da ponta
q=sys.argv[-1]; R=random.Random(3); limpa(); G={}
me=tecido('me','#8f1f1c','#df5a48',3,.35,.45,veio=('#6f1412',9,.025),verniz=.5); ch=tecido('ch','#d9b98a','#fff0cf',5,.2,.4,verniz=.4); A=tecido('Aa','#d9791a','#ffc46a',5,.25,.35,verniz=.6); Bz=tecido('Bb','#2a62a4','#8cc4f2',5,.25,.35,verniz=.6); ab=tecido('ab','#5a7f9a','#cfe4f0',4,.35,.4,verniz=.5); ab2=tecido('ab2','#3f7f74','#a8dccb',4,.35,.4,verniz=.5)
def disco(X,Y,Z):
    r=np.hypot(X,Z)*1.14; Y=Y*1.14; t=.47-np.hypot(r-1.24,Y); c=np.where(r<1.24,.15-np.abs(Y),-9); h=np.clip(.5+.5*(t-c)/.22,0,1); return (c*(1-h)+t*h+.22*h*(1-h))/1.14
mae=implicito(lambda X,Y,Z:disco(X,Y,Z)+.012*ruido3(X,Y,Z,1.2,3),(-1.55,-.85,-1.55),(1.55,.85,1.55),.036,me,8); mae.location=(0,0,-50)
def cadeia(pontas):
    """Cadeia de açúcares curta, com ramo de fucose; a ponta decide o tipo."""
    L=[]; 
    L.append(bola(.040,(0,0,.05),ch,sub=2)); L.append(bola(.040,(.008,0,.12),ch,sub=2)); L.append(bola(.040,(0,0,.19),ch,sub=2)); L.append(bola(.034,(-.055,0,.215),ab2,sub=2))
    if pontas: L.append(bola(.078,(.02,0,.285),pontas,ondula=.1,sub=3))
    bpy.ops.object.select_all(action='DESELECT')
    for o in L: o.select_set(True)
    bpy.context.view_layer.objects.active=L[0]; bpy.ops.object.join(); bpy.ops.object.transform_apply(location=True); o=bpy.context.object; o.location=(0,0,-50); return o
C={'A':cadeia(A),'B':cadeia(Bz),'O':cadeia(None)}
def celula(loc,rot,tipo,n=150,sem=0,e=1):
    o=copia(mae,loc,rot,e)
    for k,(p,nn) in enumerate(na_face(o,n,sem,passo=.235*e)):
        c=C[tipo if len(tipo)==1 else tipo[k%2]]; i=copia(c,p,(0,0,0),e*1.12); i.rotation_euler=nn.to_track_quat('Z','Y').to_euler()
    return o
if q=='tipos':
    for n,x,z,rot,s in(('A',-1.95,1.62,(.72,0,.25),1),('B',1.95,1.62,(.70,.2,-.28),2),('AB',-1.95,-1.72,(.68,.1,.22),3),('O',1.95,-1.72,(.72,0,-.24),4)):
        with grupo(G,n.lower()): celula((x,0,z),rot,n,170,s)
    estudio((.5,-14,2.6),(0,0,0),60); luz((0,-7,3),(0,0,0),230,(1,.94,.86),3.5); rende('abo-antigenos',1240,1040,pecas=G)
else:
    def y(loc,ang,e=1,m=ab):
        """Anticorpo: dois braços que pegam a ponta A e uma haste, em domínios globulares."""
        M=bpy.data.objects.new('v',None)
        def P(x,z): return Vector(loc)+Vector((math.cos(ang)*x-math.sin(ang)*z,-.25,math.sin(ang)*x+math.cos(ang)*z))*1.0
        for (x,z,r,s) in((0,-.52,.135,1),(.02,-.33,.125,2),(-.10,-.02,.115,3),(.12,0,.115,4),(-.26,.20,.12,5),(.28,.22,.12,6),(-.42,.40,.125,7),(.44,.42,.125,8)): bola(r*e,P(x*e,z*e),m if abs(x)<.4 else ab2,ondula=.18,freq=2.2,sub=4,semente=s)
        for (a,b) in(((0,-.5),(0,-.12)),((0,-.12),(-.42,.40)),((0,-.12),(.44,.42))): tubo([P(a[0]*e,a[1]*e),P((a[0]+b[0])/2*e,(a[1]+b[1])/2*e),P(b[0]*e,b[1]*e)],.045*e,m,4)
    D=2.62
    celula((0,0,0),(.68,0,.1),'A',170,1,.86)
    for n,x,z,rot,s in(('top',0,D,(.62,.1,-.1),2),('bottom',0,-D,(.70,0,.2),3),('left',-D*1.12,0,(.66,.1,.3),4),('right',D*1.12,0,(.66,.1,-.3),5)):
        with grupo(G,n): celula((x,0,z),rot,'A',170,s,.86)
    for n,sx,sz in(('abUpperLeft',-1,1),('abUpperRight',1,1),('abLowerLeft',-1,-1),('abLowerRight',1,-1)):
        with grupo(G,n): y((sx*1.62,-.1,sz*1.45),math.atan2(-sz,-sx)-math.pi/2,1.35)
    estudio((.5,-15,2.2),(0,0,0),60); luz((0,-7,3),(0,0,0),230,(1,.94,.86),3.5); rende('abo-aglutinacao',1240,1040,pecas=G)
