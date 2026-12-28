"""Kit de escultura das pranchas de Biologia (Blender, sem interface)."""
import tempfile, bpy, math, random, os
from mathutils import Vector, noise
def limpa():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.render.film_transparent=True
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(.55,.62,.75,1); b.inputs[1].default_value=.35
    return s
def cor(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def tecido(nome,a,b,escala=6,relevo=.25,sss=.15,rug=.42,fino=40,veio=None,verniz=.16,alfa=1):
    """Tecido úmido: duas cores em mancha, grão fino, poros em relevo e luz por dentro."""
    m=bpy.data.materials.new(nome); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; p=N['Principled BSDF']
    co=N.new('ShaderNodeTexCoord'); n1=N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=escala; n1.inputs['Detail'].default_value=8; n1.inputs['Roughness'].default_value=.62; L.new(co.outputs['Object'],n1.inputs['Vector'])
    r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.34; r.color_ramp.elements[1].position=.68; r.color_ramp.elements[0].color=cor(a); r.color_ramp.elements[1].color=cor(b); L.new(n1.outputs['Fac'],r.inputs[0]); saida=r.outputs[0]
    if veio:
        v=N.new('ShaderNodeTexVoronoi'); v.feature='DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value=veio[1]
        mx=N.new('ShaderNodeMix'); mx.data_type='VECTOR'; mx.inputs[0].default_value=.12; L.new(co.outputs['Object'],mx.inputs[4]); L.new(n1.outputs['Color'],mx.inputs[5]); L.new(mx.outputs[1],v.inputs['Vector'])
        rr=N.new('ShaderNodeValToRGB'); rr.color_ramp.elements[0].position=0; rr.color_ramp.elements[0].color=(1,1,1,1); rr.color_ramp.elements[1].position=veio[2]; rr.color_ramp.elements[1].color=(0,0,0,1); L.new(v.outputs['Distance'],rr.inputs[0])
        mc=N.new('ShaderNodeMix'); mc.data_type='RGBA'; L.new(rr.outputs[0],mc.inputs[0]); L.new(saida,mc.inputs[6]); mc.inputs[7].default_value=cor(veio[0]); saida=mc.outputs[2]
    ao=N.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value=.35; ao.samples=6; L.new(saida,ao.inputs['Color'])
    es=N.new('ShaderNodeMix'); es.data_type='RGBA'; es.blend_type='MULTIPLY'; es.inputs[0].default_value=.55; L.new(saida,es.inputs[6]); L.new(ao.outputs['Color'],es.inputs[7]); L.new(es.outputs[2],p.inputs['Base Color'])
    n2=N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=fino; n2.inputs['Detail'].default_value=6; L.new(co.outputs['Object'],n2.inputs['Vector'])
    bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=relevo; bp.inputs['Distance'].default_value=.05; L.new(n2.outputs['Fac'],bp.inputs['Height']); b2=N.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=relevo; b2.inputs['Distance'].default_value=.12; L.new(n1.outputs['Fac'],b2.inputs['Height']); L.new(bp.outputs[0],b2.inputs['Normal']); L.new(b2.outputs[0],p.inputs['Normal'])
    p.inputs['Roughness'].default_value=rug; p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Radius'].default_value=(.25,.09,.05); p.inputs['Subsurface Scale'].default_value=.35; p.inputs['Coat Weight'].default_value=verniz; p.inputs['Coat Roughness'].default_value=.28; p.inputs['Alpha'].default_value=alfa
    return m
def _liga(o,m):
    if o.name not in bpy.context.scene.collection.objects and not o.users_collection: bpy.context.scene.collection.objects.link(o)
    if m: o.data.materials.clear(); o.data.materials.append(m)
    return o
def liso(o):
    for p in o.data.polygons: p.use_smooth=True
    return o
def bola(r,loc=(0,0,0),m=None,esc=(1,1,1),ondula=0,freq=2,sub=5,semente=0,pregas=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1,location=(0,0,0)); o=bpy.context.object
    d=Vector((semente*7.3,semente*3.1,semente))
    for v in o.data.vertices:
        n=v.co.normalized(); k=1+ondula*noise.fractal(n*freq+d,1,2,4)
        if pregas: k-=pregas*abs(noise.noise(n*freq*2.2+d))**.5
        v.co=Vector((n.x*esc[0],n.y*esc[1],n.z*esc[2]))*r*k
    o.location=loc; _liga(o,m); return liso(o)
def tubo(pts,r,m=None,res=6,raios=None,fecha=False):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=res; c.use_fill_caps=True; c.resolution_u=8
    s=c.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u=True; s.order_u=4; s.use_cyclic_u=fecha
    for i,p in enumerate(pts): s.points[i].co=(*p,1); s.points[i].radius=raios[i] if raios else 1
    o=bpy.data.objects.new('t',c); bpy.context.scene.collection.objects.link(o); c.materials.append(m) if m else None
    return o
def semeia(base,pontos,escala=(.8,1.2),semente=0,normais=None):
    R=random.Random(semente)
    for i,p in enumerate(pontos):
        o=bpy.data.objects.new('s',base.data); o.location=p; e=R.uniform(*escala); o.scale=(e,e,e)
        o.rotation_euler=normais[i].to_track_quat('Z','Y').to_euler() if normais else (R.uniform(0,6),R.uniform(0,6),R.uniform(0,6)); bpy.context.scene.collection.objects.link(o)
def corta(o,corte,op='DIFFERENCE'):
    b=o.modifiers.new('c','BOOLEAN'); b.object=corte; b.operation=op; b.solver='EXACT'; bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.modifier_apply(modifier='c'); return o
def cubo(tam,loc,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=tam; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); return o
def luz(loc,alvo,e,c,tam):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.color=c; l.size=tam; o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(Vector(alvo)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o)
def estudio(cam,alvo=(0,0,0),lente=62,forca=1,esc=1):
    luz((-5*esc,-6*esc,7*esc),alvo,760*forca*esc*esc,(1,.93,.84),4.2*esc); luz((7*esc,-3*esc,2*esc),alvo,260*forca*esc*esc,(.78,.87,1),5*esc); luz((3*esc,7*esc,5*esc),alvo,900*forca*esc*esc,(1,.86,.72),2.5*esc)
    c=bpy.data.cameras.new('c'); c.lens=lente; o=bpy.data.objects.new('c',c); o.location=cam; o.rotation_euler=(Vector(alvo)-Vector(cam)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera=o
def enquadra(w,h,folga=.03):
    """A peça inteira cabe no quadro: mede a silhueta de um render miúdo, que não erra como a caixa."""
    import numpy as np
    s=bpy.context.scene; c=s.camera.data; s.cycles.samples=1; s.cycles.use_denoising=False; s.cycles.max_bounces=0; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    M=300; W=int(M*w/max(w,h)); H=int(M*h/max(w,h)); s.render.resolution_x=W; s.render.resolution_y=H; c.lens*=.6; f=os.path.join(tempfile.gettempdir(),f'enq{os.getpid()}.png')
    for _ in range(3):
        s.render.filepath=f; bpy.ops.render.render(write_still=True); im=bpy.data.images.load(f,check_existing=False); A=np.array(im.pixels[:]).reshape(H,W,4)[...,3]>.02; bpy.data.images.remove(im)
        xs=np.where(A.any(0))[0]; ys=np.where(A.any(1))[0]; x0,x1,y0,y1=xs[0],xs[-1]+1,ys[0],ys[-1]+1
        e=min((1-2*folga)*W/(x1-x0),(1-2*folga)*H/(y1-y0)); c.lens*=e; c.shift_x=(c.shift_x+((x0+x1)/2-W/2)/M)*e; c.shift_y=(c.shift_y+((y0+y1)/2-H/2)/M)*e
    os.remove(f)
class grupo:
    """`with grupo(G,'nome'):` guarda em G os objetos criados ali: é uma peça que a tela vai mover."""
    def __init__(s,G,nome): s.G,s.n=G,nome
    def __enter__(s): s.a=set(bpy.context.scene.collection.all_objects)
    def __exit__(s,*_): s.G.setdefault(s.n,[]).extend(o for o in bpy.context.scene.collection.all_objects if o not in s.a and o.location.z>-40)
def rende(nome,w=1200,h=1000,am=64,prof=True,pecas=None):
    enquadra(w,h); s=bpy.context.scene; f=float(os.environ.get('ESC','1')); s.render.resolution_x=int(w*f); s.render.resolution_y=int(h*f); s.cycles.samples=int(os.environ.get('AM',am)); s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'; s.cycles.max_bounces=5; s.cycles.transparent_max_bounces=8
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.filepath=f'{os.environ.get("OUT","../out")}/{nome}.png'; bpy.ops.render.render(write_still=True); final=s.render.filepath
    if pecas and prof:
        # o fundo sem as peças e cada peça sozinha, na mesma câmera: nada a recortar nem a remendar
        todas=[o for l in pecas.values() for o in l]; resto=[o for o in s.collection.all_objects if o not in todas and o.type in('MESH','CURVE')]; os.makedirs(final[:-4],exist_ok=True)
        for o in todas: o.hide_render=True
        s.render.filepath=final[:-4]+'/plate.png'; bpy.ops.render.render(write_still=True)
        for o in resto: o.hide_render=True
        for n,l in pecas.items():
            for o in l: o.hide_render=False
            s.render.filepath=f'{final[:-4]}/{n}.png'; bpy.ops.render.render(write_still=True)
            for o in l: o.hide_render=True
        for o in todas+resto: o.hide_render=False
        s.render.filepath=final
    if os.environ.get('SOCOR') or not prof: return
    # profundidade verdadeira: a mesma vista, com a distância à câmera no lugar da cor
    m=bpy.data.materials.new('z'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); cd=t.nodes.new('ShaderNodeCameraData'); mr=t.nodes.new('ShaderNodeMapRange'); e=t.nodes.new('ShaderNodeEmission'); o=t.nodes.new('ShaderNodeOutputMaterial')
    dg=bpy.context.evaluated_depsgraph_get(); cm=s.camera.matrix_world.inverted(); zs=[]
    for i in dg.object_instances:
        if i.object.type in('MESH','CURVE') and i.matrix_world.translation.z>-40: zs+= [-(cm@(i.matrix_world@Vector(b))).z for b in i.object.bound_box]
    mr.inputs[1].default_value=max(zs); mr.inputs[2].default_value=max(.01,min(zs)); t.links.new(cd.outputs['View Z Depth'],mr.inputs[0]); t.links.new(mr.outputs[0],e.inputs[0]); t.links.new(e.outputs[0],o.inputs[0])
    bpy.context.view_layer.material_override=m; s.view_settings.view_transform='Raw'; s.view_settings.look='None'; s.cycles.samples=8; s.cycles.use_denoising=False; s.render.image_settings.color_depth='16'; s.render.filepath=final.replace('.png','-z.png'); bpy.ops.render.render(write_still=True)
    if pecas:
        for o in todas: o.hide_render=True
        s.render.filepath=final[:-4]+'/plate-z.png'; bpy.ops.render.render(write_still=True)
def esfera_pts(n,r=1):
    g=math.pi*(3-5**.5); return [Vector((math.cos(i*g)*(1-(y:=1-2*(i+.5)/n)**2)**.5,math.sin(i*g)*(1-y*y)**.5,y))*r for i in range(n)]

def bolsa(w,d,h,m,z=0,curva=0,onda=.05,sem=0,borda=.9,loc=(0,0,0),rot=(0,0,0),sub=6,eixo=False):
    """Cisterna: saco achatado, de borda inflada, que pode se curvar como tigela (ou só num eixo)."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1); o=bpy.context.object; q=Vector((sem*5.1,sem*2.7,0))
    for v in o.data.vertices:
        n=v.co.normalized(); a=math.asin(max(-1,min(1,n.z))); rho=math.cos(a)**.55; f=math.hypot(n.x,n.y) or 1; x=n.x/f*rho; y=n.y/f*rho
        esp=h*(.55+borda*rho**7)*(1 if n.z>=0 else -1)*abs(math.sin(a))**.6
        k=1+.09*noise.noise(Vector((x,y,0))*2+q); X=x*w*k; Y=y*d*k
        v.co=(X,Y,esp+z+curva*(X*X+(0 if eixo else Y*Y))+onda*noise.noise(Vector((X,Y,0))*1.6+q))
    o.location=loc; o.rotation_euler=rot; _liga(o,m); return liso(o)
def na_face(o,n,sem=0,cima=True,passo=1):
    """Pontos e normais de mundo espalhados na superfície."""
    bpy.context.view_layer.update(); R=random.Random(sem); M=o.matrix_world; vs=list(o.data.vertices); R.shuffle(vs); out=[]
    for v in vs:
        p=M@v.co
        if all((p-q).length>passo for q,_ in out): out.append((p,(M.to_3x3()@v.normal).normalized()))
        if len(out)>=n: break
    return out
def ribossomo(r,m):
    a=bola(r,(0,0,r*.55),m,(1,1,.8),.12,sub=2); b=bola(r*.72,(0,0,r*1.55),m,(1.1,1,.7),.12,sub=2,semente=2)
    bpy.ops.object.select_all(action='DESELECT'); a.select_set(True); b.select_set(True); bpy.context.view_layer.objects.active=a; bpy.ops.object.join(); bpy.ops.object.transform_apply(location=True); a.location=(0,0,-50); return a
def mito(L,r,ext,inn,cris,mat,corte=True,cristas=11,loc=(0,0,0),rot=(0,0,0),sub=6):
    """Mitocôndria: cápsula dupla; no corte, a membrana interna entra em cristas."""
    def caps(R,l,m,s):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=s,radius=1); o=bpy.context.object
        for v in o.data.vertices:
            n=v.co.normalized(); k=1+.035*noise.noise(n*2.4); v.co=(n.x*R*k+(l/2)*math.tanh(n.x*3.2),n.y*R*k,n.z*R*k+.05*R*math.sin(n.x*2.5))
        _liga(o,m); return liso(o)
    pecas=[]
    if not corte: pecas.append(caps(r,L,ext,sub-1))
    else:
        for (R1,R2,m) in ((r,r*.94,ext),(r*.87,r*.80,inn)):
            a=caps(R1,L*(R1/r),m,sub); b=caps(R2,L*(R1/r),None,sub); corta(a,b); bpy.data.objects.remove(b); c=cubo((L*3,r*3,r*3),(0,-r*1.5-.02*r,r*1.2)); c.rotation_euler=(.35,0,0); corta(a,c); bpy.data.objects.remove(c); pecas.append(liso(a))
        a=caps(r*.80,L*.9,mat,sub-1); c=cubo((L*3,r*3,r*3),(0,-r*1.42,r*1.05)); c.rotation_euler=(.35,0,0); corta(a,c); bpy.data.objects.remove(c); pecas.append(a)
        T=L+r*1.5
        for i in range(cristas):
            x=-T/2+T*(i+.5)/cristas; q=((x)/(T/2)); alt=r*.80*(max(.1,1-abs(q)**4))**.5; lado=1 if i%2 else -1
            b=bolsa(alt*.9,alt*.98,r*.06,cris,onda=.05*r,sem=i,borda=.8,sub=5); b.rotation_euler=(0,math.pi/2+.10*math.sin(i*2.1),.12*math.sin(i*1.7)); b.location=(x,.0,lado*r*.13)
            c=cubo((L*3,r*3,r*3),(0,-r*1.5-.05*r,r*1.17)); c.rotation_euler=(.35,0,0); bpy.context.view_layer.update(); corta(b,c); bpy.data.objects.remove(c); pecas.append(liso(b))
    bpy.ops.object.select_all(action='DESELECT')
    for p in pecas: p.select_set(True)
    bpy.context.view_layer.objects.active=pecas[0]; bpy.ops.object.transform_apply(location=True,rotation=True); 
    if len(pecas)>1: bpy.ops.object.join()
    o=bpy.context.object; o.location=loc; o.rotation_euler=rot; return o

def malha(o):
    """Curva repetida centenas de vezes pesa como centenas de curvas; vira malha única."""
    bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); n=bpy.data.objects.new('m',me); bpy.context.scene.collection.objects.link(n); n.location=o.location; bpy.data.objects.remove(o); return liso(n)
def copia(b,p,rot=(0,0,0),e=1):
    o=bpy.data.objects.new('i',b.data); o.location=p; o.rotation_euler=rot; o.scale=(e,e,e) if not hasattr(e,'__len__') else e; bpy.context.scene.collection.objects.link(o); return o
def dna(path,r,fio,m1,m2,passo=.42,par=None):
    """Dupla hélice ao longo de um caminho de pontos."""
    A=[];B=[]; ac=0; up=Vector((0,0,1)); ant=None
    for i,p in enumerate(path):
        p=Vector(p); t=(Vector(path[min(i+1,len(path)-1)])-Vector(path[max(0,i-1)])).normalized()
        if ant is None: ant=t.orthogonal().normalized()
        n=(ant-t*ant.dot(t)).normalized(); ant=n; b=t.cross(n)
        if i: ac+=(p-Vector(path[i-1])).length
        a=6.283*ac/passo; f=lambda a:p+(n*math.cos(a)+b*math.sin(a))*r
        A.append(f(a)); B.append(f(a+2.5))
    tubo(A,fio,m1,3); tubo(B,fio,m2,3)
    if par:
        for i in range(0,len(A),2): tubo([A[i],(A[i]+B[i])/2,B[i]],fio*.62,par,2)
def implicito(f,lo,hi,passo,m=None,suave=1):
    """Superfície onde f(x,y,z)=0 (f>0 dentro), para formas que esfera e tubo não dão: esponja, tecido, dobras."""
    import numpy as np; from skimage import measure
    ax=[np.arange(lo[i]-passo,hi[i]+2*passo,passo) for i in range(3)]; X,Y,Z=np.meshgrid(*ax,indexing='ij'); F=f(X,Y,Z).astype(np.float32); F[[0,-1]]=-1; F[:,[0,-1]]=-1; F[:,:,[0,-1]]=-1
    v,q,_,_=measure.marching_cubes(F,0,spacing=(passo,)*3); v+=np.array([a[0] for a in ax]); me=bpy.data.meshes.new('i'); me.from_pydata(v.tolist(),[],q[:,::-1].tolist()); me.update(); o=bpy.data.objects.new('i',me); bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    if suave: s=o.modifiers.new('s','SMOOTH'); s.iterations=suave; s.factor=.5
    return liso(o)
def ruido3(X,Y,Z,esc=1,sem=0,oit=3):
    """Ruído suave em grade, para o campo implícito não sair com cara de fórmula."""
    import numpy as np; from scipy.ndimage import map_coordinates
    R=np.random.RandomState(sem); g=R.rand(24,24,24); s=0; a=1; t=0
    for k in range(oit): c=np.stack([X,Y,Z]).reshape(3,-1)*esc*2**k+k*3.7; s=s+a*map_coordinates(g,c,order=1,mode='grid-wrap'); t+=a; a*=.5
    return (s/t*2-1).reshape(X.shape)
def caixa(w,d,h,loc=(0,0,0),m=None,quina=.45,ondula=.05,semente=0,sub=4):
    """Célula vegetal: bloco de cantos moles, com as faces levemente estufadas."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1); o=bpy.context.object; q=Vector((semente*5.3,semente*2.9,semente*1.7))
    for v in o.data.vertices:
        n=v.co.normalized(); s=(abs(n.x)**(2/quina)+abs(n.y)**(2/quina)+abs(n.z)**(2/quina))**(quina/2); k=(1+ondula*noise.noise(n*1.7+q))/s; v.co=(n.x*k*w/2,n.y*k*d/2,n.z*k*h/2)
    o.location=loc; _liga(o,m); return liso(o)
def cone(X,Y,Z,a,b,ra,rb):
    """Campo de um osso ou membro: segmento de `a` a `b` com raio que muda (positivo por dentro)."""
    import numpy as np; d=[b[i]-a[i] for i in range(3)]; q=sum(c*c for c in d) or 1; t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/q,0,1)
    return ra+(rb-ra)*t-np.sqrt((X-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)
def elip(X,Y,Z,c,r):
    import numpy as np; return (1-np.sqrt(((X-c[0])/r[0])**2+((Y-c[1])/r[1])**2+((Z-c[2])/r[2])**2))*min(r)
def funde(a,b,k=.2):
    """Une dois campos com a junta macia, como carne e não como peças encostadas."""
    import numpy as np; h=np.clip(.5+.5*(a-b)/k,0,1); return b*(1-h)+a*h+k*h*(1-h)
def junta(L):
    """Une objetos num só, estacionado fora da cena, para ser copiado."""
    bpy.ops.object.select_all(action='DESELECT'); L=[malha(o) if o.type=='CURVE' else o for o in L]
    for o in L: o.select_set(True)
    bpy.context.view_layer.objects.active=L[0]; bpy.ops.object.join(); bpy.ops.object.transform_apply(location=True); o=bpy.context.object; o.location=(0,0,-50); return o
