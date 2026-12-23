import json,struct,numpy as np
def salva(f,X,I,C=None,NN=None):
    X=X.astype(np.float32);I=I.astype(np.uint32)
    fn=np.cross(X[I[:,1]]-X[I[:,0]],X[I[:,2]]-X[I[:,0]]);N=np.zeros_like(X);[np.add.at(N,I[:,k],fn) for k in range(3)];N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
    if NN is not None: N=NN
    C=(np.ones_like(X)*.8 if C is None else C).astype(np.float32);bl=[X.tobytes(),N.astype(np.float32).tobytes(),C.tobytes(),I.tobytes()];o=0;bv=[]
    for b in bl: bv.append(dict(buffer=0,byteOffset=o,byteLength=len(b)));o+=len(b)
    j=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[0])],nodes=[dict(mesh=0)],meshes=[dict(primitives=[dict(attributes=dict(POSITION=0,NORMAL=1,COLOR_0=2),indices=3,material=0)])],materials=[dict(pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.8),doubleSided=True)],buffers=[dict(byteLength=o)],bufferViews=bv,
      accessors=[dict(bufferView=0,componentType=5126,count=len(X),type='VEC3',min=X.min(0).tolist(),max=X.max(0).tolist()),dict(bufferView=1,componentType=5126,count=len(X),type='VEC3'),dict(bufferView=2,componentType=5126,count=len(X),type='VEC3'),dict(bufferView=3,componentType=5125,count=I.size,type='SCALAR')])
    s=json.dumps(j).encode();s+=b' '*(-len(s)%4);b=b''.join(bl);open(f,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(s)+len(b))+struct.pack('<I4s',len(s),b'JSON')+s+struct.pack('<I4s',len(b),b'BIN\0')+b)
