import json,struct,numpy as np,io
from PIL import Image
from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components as cc
def le(u):
    b=open(f'sk/{u}.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:];CT={5126:np.float32,5125:np.uint32,5123:np.uint16};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];c=NC[a['type']];t=CT[a['componentType']];o=v.get('byteOffset',0)+a.get('byteOffset',0);s=v.get('byteStride',0) or c*np.dtype(t).itemsize
        return np.stack([np.frombuffer(B,t,c,o+k*s) for k in range(a['count'])]) if s!=c*np.dtype(t).itemsize else np.frombuffer(B,t,a['count']*c,o).reshape(-1,c)
    P={}
    from ext import loc
    G={}
    def walk(i,M): G[i]=M@loc(j['nodes'][i]); [walk(k,G[i]) for k in j['nodes'][i].get('children',[])]
    [walk(r,np.eye(4)) for r in j['scenes'][0]['nodes']]
    im=[Image.open(io.BytesIO(B[j['bufferViews'][x['bufferView']]['byteOffset']:][:j['bufferViews'][x['bufferView']]['byteLength']])).convert('RGB') for x in j.get('images',[])]
    out=[]
    for i,nd in enumerate(j['nodes']):
        if 'mesh' in nd:
            for p in j['meshes'][nd['mesh']]['primitives']:
                X=acc(p['attributes']['POSITION']);X=(np.c_[X,np.ones(len(X))]@G[i].T)[:,:3];out.append((X,acc(p['attributes']['TEXCOORD_0']),acc(p['indices']).reshape(-1,3).astype(int)))
    return out,im
def solda(X,U,I):
    u,ix,inv=np.unique(np.round(X,4),axis=0,return_index=True,return_inverse=True);I=inv.ravel()[I];I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])];return X[ix],U[ix],I
def comp(X,I): return cc(coo_matrix((np.ones(len(I)*2),(np.r_[I[:,0],I[:,1]],np.r_[I[:,1],I[:,2]])),shape=(len(X),)*2),False)
if __name__=='__main__':
    for u in ('0aa8cccf08624039b72a50ff7e2490b6','f62bfd9c3ad047e08cd932fef6c40dc6','7a8eb467c52d4796919af35b0cc2cef8'):
        ps,im=le(u);print(u[:4],[x.size for x in im])
        for X,U,I in ps:
            X,U,I=solda(X,U,I);k,l=comp(X,I);print(len(X),k,[(int((l==q).sum()),X[l==q].min(0).round(1).tolist(),X[l==q].max(0).round(1).tolist()) for q in range(min(k,6))])
            if len(X)>3000:
                m=X[:,0].mean();s=np.abs(X[:,0]-m)<.25*(X[:,0].ptp() if hasattr(X[:,0],'ptp') else np.ptp(X[:,0]))/12
                h=X[s];y0,y1=h[:,1].min(),h[:,1].max();print('perfil',[(round(y,1),round(h[(np.abs(h[:,1]-y)<(y1-y0)/70)][:,2].max(),2)) for y in np.linspace(y0+.3*(y1-y0),y0+.72*(y1-y0),34) if (np.abs(h[:,1]-y)<(y1-y0)/70).any()])
