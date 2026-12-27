from kit import *; import numpy as np
# ovogênese e espermatogênese: um gameta que guarda o citoplasma, quatro que viajam leves
R=random.Random(4); limpa(); G={}
zo=tecido('zo','#c98fb0','#fbdcea',3,.3,.55,verniz=.6); ci=tecido('ci','#d99a86','#ffe2cc',2.6,.5,.5,fino=24); me=tecido('me','#a85068','#f0a8b0',5,.3,.4,verniz=.5); nu=tecido('nu','#6a3f8c','#c49ae0',4,.35,.4,verniz=.4); cr=tecido('cr','#b86a8c','#f6bcd2',4,.4,.45,verniz=.4); gr=tecido('gr','#d98a2c','#ffd890',5,.2,.4,verniz=.6); cb=tecido('cb','#4f7fb5','#b4d8f4',4,.35,.45,verniz=.6); ac=tecido('ac','#7fb0d8','#dcf0fc',3,.2,.5,verniz=.8); mt=tecido('mt','#c0602c','#f6b078',5,.3,.35,verniz=.5); ca=tecido('ca','#6f94bc','#d4e8f8',4,.25,.45,verniz=.5); cz=tecido('cz','#a32f2c','#f59a84',6,.4,.3,verniz=.5)
def meia(r1,r2,m,y,s=6,sem=1,o_=.02):
    a=bola(r1,m=m,ondula=o_,sub=s,semente=sem); b=bola(r2,ondula=o_,sub=s,semente=sem); corta(a,b); bpy.data.objects.remove(b); c=cubo((9,6,9),(0,y-3,0)); corta(a,c); bpy.data.objects.remove(c); return liso(a)
with grupo(G,'ovum'):
    meia(2.0,1.78,zo,-.35); oo=meia(1.45,1.37,me,-.25); oo.location=(.12,0,-.14); o=bola(1.36,(.12,0,-.14),ci,ondula=.02,sub=6,semente=1); bpy.context.view_layer.update(); c=cubo((9,6,9),(0,-3+.12,0)); corta(o,c); bpy.data.objects.remove(c); liso(o)
    for k in range(240): a=k*2.4; d=1.26*(k/240)**.5; bola(R.uniform(.022,.055),(.12+math.cos(a)*d,.12,-.14+math.sin(a)*d),gr if k%3 else ci,sub=2)
    bola(.52,(.30,.10,.10),nu,ondula=.04,sub=5); bola(.17,(.40,-.34,.18),me,sub=4)
    for k,p in enumerate(esfera_pts(230,2.24)):
        if p.y>-.55 : o=bola(R.uniform(.20,.27),p+Vector((0,.05,0)),cr,(.8,.8,1.35),.10,sub=4,semente=k%6); o.rotation_euler=p.to_track_quat('Z','Y').to_euler(); bola(.075,p*1.03+Vector((0,-.20,0)),nu,sub=2)
for a,r,k in((2.42,.23,1),(2.75,.17,3),(2.12,.16,5)):
    with grupo(G,'polares'): p=Vector((math.cos(a)*1.56,-.12,math.sin(a)*1.56)); bola(r,p,cr,(1,.8,1),.07,sub=4,semente=k); bola(r*.45,p+Vector((0,-r*.62,0)),nu,sub=3)
def esperma(p,ang,fase,e=1):
    """Cabeça em corte com o núcleo compacto, capuz acrossômico, mitocôndrias em espiral e cauda."""
    d=Vector((math.cos(ang),0,math.sin(ang))); n=Vector((-d.z,0,d.x)); q=d.to_track_quat('X','Z').to_euler(); p=Vector(p)
    o=bola(.36*e,p,ac,(1.35,.72,.85),0,sub=5); o.rotation_euler=q; bpy.context.view_layer.update(); c=bola(.34*e,p+Vector((0,-.20*e,0)),None,(1.10,.72,.72),0,sub=5); c.rotation_euler=q; bpy.context.view_layer.update(); corta(o,c); bpy.data.objects.remove(c); liso(o)
    o=bola(.30*e,p-d*.02*e,cb,(1.15,.62,.75),.05,sub=5); o.rotation_euler=q
    F=lambda s:p-d*(.42+s)*e+n*.20*e*math.sin(s*2.1+fase)*min(1,s*.9)
    tubo([F(s*.05) for s in range(0,16)],.058*e,ca,5)
    tubo([F(s*.0145)+(n*math.cos(s*.95)+Vector((0,1,0))*math.sin(s*.95))*.085*e for s in range(52)],.040*e,mt,4)
    tubo([F(.72+s*.15) for s in range(19)],.045*e,ca,5,[1.25-s*.055 for s in range(19)])
with grupo(G,'sperm'):
    for k,(x,z,a) in enumerate(((3.35,1.75,3.30),(3.05,.55,3.18),(3.05,-.62,3.10),(3.35,-1.80,2.98))): esperma((x,-.3,z),a,k*1.7,1.0)
estudio((.6,-14,2.0),(1.2,0,0),60); luz((0,-7,3),(1,0,0),220,(1,.94,.88),3.5); rende('gametas',1400,860,pecas=G)
