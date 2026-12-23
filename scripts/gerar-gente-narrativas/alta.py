from ext import *
from scipy.spatial import cKDTree
def est(node):
    nd=j['nodes'][node];p=j['meshes'][nd['mesh']]['primitives'][0];P=acc(p['attributes']['POSITION']);X=(np.c_[P,np.ones(len(P))]@G[node].T)[:,:3];I=acc(p['indices']).reshape(-1,3).astype(int)
    u,ix,inv=np.unique(np.round(X,5),axis=0,return_index=True,return_inverse=True);I=inv.ravel()[I];I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])];return X[ix],I
if __name__=='__main__':
    for n in (161,320,322,324,325):
        X,I=est(n);print(n,len(X),len(I),X.min(0).round(2),X.max(0).round(2))
    for a,cx in (((7,0,0),-1.5),((166,2,1),1.5)):
        c=corpo(*a);T=cKDTree(c['X']-[cx,0,0])
        for n in (161,320,322,324,325):
            X,I=est(n);m=(X.min(0)+X.max(0))/2
            for q in (X-[m[0],0,0],X-[round(m[0]*2)/2,0,0]): print(a[0],n,T.query(q)[0].mean().round(4),end=' | ')
        print()
