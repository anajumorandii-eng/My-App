from kit import *
def T(n,a,b,e=5,**k): return tecido(n,a,b,e,k.pop('rel',.38),k.pop('sss',.35),**{'verniz':.5,**k})
def curva(P,n=24):
    """Amostra suave (Catmull-Rom) por pontos dados."""
    P=[Vector(p) for p in P]; P=[P[0]*2-P[1]]+P+[P[-1]*2-P[-2]]; O=[]
    for i in range(1,len(P)-2):
        for k in range(n): t=k/n; a,b,c,d=P[i-1:i+3]; O.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return O+[P[-2]]
def contorno(P):
    """Campo 2D de um contorno fechado em (x,z): positivo por dentro. Serve às formas que só o desenho descreve, como asa e folha."""
    import numpy as np; Q=[(p[0],p[1]) for p in P]
    def f(X,Z):
        d=np.full(X.shape,9.); s=np.zeros(X.shape,bool)
        for (ax,az),(bx,bz) in zip(Q,Q[1:]+Q[:1]):
            ex,ez=bx-ax,bz-az; t=np.clip(((X-ax)*ex+(Z-az)*ez)/(ex*ex+ez*ez+1e-9),0,1); d=np.minimum(d,np.hypot(X-ax-t*ex,Z-az-t*ez)); s^=((az>Z)!=(bz>Z))&(X<(bx-ax)*(Z-az)/(bz-az+1e-12)+ax)
        return np.where(s,d,-d)
    return f
