import json,struct,numpy as np
b=open('sk/7311fcfdc03e4234900eeced42a1e669.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
CT={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];c=NC[a['type']];t=CT[a['componentType']];o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride',0) or c*np.dtype(t).itemsize
    if s==c*np.dtype(t).itemsize: return np.frombuffer(B,t,a['count']*c,o).reshape(a['count'],c)
    return np.stack([np.frombuffer(B,t,c,o+k*s) for k in range(a['count'])])
def loc(nd):
    if 'matrix' in nd: return np.array(nd['matrix']).reshape(4,4).T
    M=np.eye(4); 
    if 'rotation' in nd: x,y,z,w=nd['rotation'];M[:3,:3]=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]
    if 'scale' in nd: M[:3,:3]=M[:3,:3]*np.array(nd['scale'])
    if 'translation' in nd: M[:3,3]=nd['translation']
    return M
G={}
def walk(i,P): G[i]=P@loc(j['nodes'][i]); [walk(k,G[i]) for k in j['nodes'][i].get('children',[])]
for r in j['scenes'][0]['nodes']: walk(r,np.eye(4))
import re
def corpo(node,mesh,skin):
    p=j['meshes'][mesh]['primitives'][0];A=p['attributes'];P=acc(A['POSITION']);J=acc(A['JOINTS_0']).astype(int);W=acc(A['WEIGHTS_0']).astype(float);I=acc(p['indices']).reshape(-1,3).astype(int)
    if W.max()>1.5: W/=255.
    s=j['skins'][skin];ib=acc(s['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1);M=np.stack([G[k]@ib[q] for q,k in enumerate(s['joints'])])
    H=np.c_[P,np.ones(len(P))];X=np.einsum('vk,vkab,vb->va',W/W.sum(1,keepdims=True),M[J],H)[:,:3]
    names=[re.sub(r'_\d+$','',j['nodes'][k]['name']) for k in s['joints']];heads=np.stack([G[k][:3,3] for k in s['joints']])
    # solda por posição
    K=np.round(X,5);u,ix,inv=np.unique(K,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();I=inv[I];I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]
    return dict(X=X[ix],J=J[ix],W=W[ix],I=I,names=names,heads=heads)
if __name__=='__main__':
    for a in ((7,0,0),(166,2,1)):
        c=corpo(*a);X=c['X'];print(len(X),len(c['I']),X.min(0),X.max(0))
        print({n:h.round(2).tolist() for n,h in zip(c['names'],c['heads']) if re.match(r'(spine|shoulder|upper_arm|forearm|hand|thigh|shin|foot|toe|heel|eye|face|pelvis|breast)',n)})
        # componentes
        from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components as cc
        I=c['I'];k,l=cc(coo_matrix((np.ones(len(I)*2),(np.r_[I[:,0],I[:,1]],np.r_[I[:,1],I[:,2]])),shape=(len(X),)*2),False);print(k,[(int((l==q).sum()),X[l==q].mean(0).round(2).tolist()) for q in range(min(k,8))])
