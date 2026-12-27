from kit import *
limpa(); ext=tecido('e','#b5562f','#e8975f',4,.3,.25,veio=('#8a3a1e',7,.04)); inn=tecido('i','#c9762f','#f3b566',6,.3,.3); cris=tecido('c','#d98a3d','#ffd08a',7,.35,.35,fino=50); mat=tecido('m','#7a2f2a','#b0564a',6,.4,.3)
o=mito(3.4,1.15,ext,inn,cris,mat,cristas=13); o.rotation_euler=(0,0,0)
g=bola(.03,(0,0,-50),tecido('atp','#f6dba0','#fff1cf',8,.2,.2),sub=2); P=[(p,n) for p,n in na_face(o,2600,1,passo=.07) if p.y>-.5 and abs(p.x)<2.3 and p.length<9 and (p.y**2+p.z**2)**.5<.82]; semeia(g,[p+n*.02 for p,n in P][:900],(.7,1.1),2)
luz((0,-4,3),(0,0,0),120,(1,.85,.7),2); estudio((2.0,-8.8,5.6),(0,0,-.05),68); rende('mitocondria',1200,800)
