from kit import *; import sys
# íon cercado de água: o cátion chama o oxigênio, o ânion chama os hidrogênios
an='a' in sys.argv; limpa(); O=tecido('O','#b9332d','#dc5546',3,.12,.35,fino=26,verniz=.8); H=tecido('H','#dde5ec','#ffffff',3,.10,.3,fino=26,verniz=.8); I=tecido('I',*(('#4d9f5e','#86cf8c') if an else ('#d3942a','#f4c65c')),3,.15,.35,fino=22,verniz=.8)
R=random.Random(3); rI=.95 if an else .62; bola(rI,m=I,ondula=.03,sub=6)
def agua(c,h,giro):
    """h: para onde apontam os hidrogênios."""
    h=h.normalized(); e=h.orthogonal().normalized(); e=(math.cos(giro)*e+math.sin(giro)*h.cross(e)).normalized(); bola(.46,c,O,ondula=.03,sub=5)
    for s in(-1,1): bola(.29,c+(h*math.cos(.912)+e*math.sin(.912)*s)*.50,H,ondula=.03,sub=5)
d=[Vector((q*.816*math.cos(math.radians(a)),-q*.577,q*.816*math.sin(math.radians(a)))) for q in(1,-1) for a in(80,200,320)] # nenhuma na frente do íon: ele é o assunto
for k,n in enumerate(d):
    if an: # um dos hidrogênios encosta no ânion
        e=n.orthogonal().normalized(); h=(-n*math.cos(.912)+e*math.sin(.912)); agua(n*(rI+.86),h,0 if abs(h.cross(h.orthogonal()).dot(e))<.5 else 1.57)
    else: agua(n*(rI+.50),n,k*1.3)
for k in range(16):
    n=esfera_pts(16)[k]; agua(n*(3.0+.35*R.random()),Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))),R.random()*6)if n.y>-.35 else None
estudio((1.6,-10,3.2),(0,0,0),60); rende('agua-anion' if an else 'agua-cation',1100,1000)
