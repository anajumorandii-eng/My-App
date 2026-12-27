from kit import *; import numpy as np
# cabeça de osso longo serrada: casca compacta por fora, trabéculas por dentro
limpa(); c1=tecido('c1','#cbb58f','#f2e6c9',4,.3,.2,rug=.55,verniz=.08,veio=('#a88a5c',7,.02)); c2=tecido('c2','#b98d62','#ecd2a6',7,.35,.25,rug=.5,verniz=.12); med=tecido('med','#8f2f2a','#cf6a55',5,.4,.4,verniz=.5)
def osso(X,Y,Z):
    haste=1.0-np.hypot(X,Y)/(.92+.10*np.clip(Z+1.6,0,3)**1.5)-np.clip(Z-.7,0,9)*1.1; cab=1.55-np.sqrt((X-.35)**2+Y**2*1.15+(Z-1.5)**2); tr=.85-np.sqrt((X+.95)**2+Y**2+(Z-.75)**2)
    k=5; return np.log(np.exp(k*haste)+np.exp(k*cab)+np.exp(k*tr))/k+.05*ruido3(X,Y,Z,1.1,2)
lo,hi=(-2.6,-2.0,-2.3),(2.4,2.0,3.8); corte=lambda Y:Y-.02
casca=lambda X,Y,Z:np.minimum.reduce([osso(X,Y,Z),np.where(Z<-.4,.30,.13+.0*Z)-osso(X,Y,Z)+.03*ruido3(X,Y,Z,3,5),corte(Y),Z+2.2])
implicito(casca,lo,hi,.028,c1)
def esp(X,Y,Z):
    w=.35*ruido3(X,Y,Z,.8,7); s=8.6; g=np.sin(s*(X+w))*np.cos(s*(Y+w))+np.sin(s*(Y+w))*np.cos(s*(Z-w))+np.sin(s*(Z-w))*np.cos(s*(X+w)); g=.46-np.abs(g-.25)+.25*ruido3(X,Y,Z,2.2,9)
    return np.minimum.reduce([g*.12,osso(X,Y,Z)-.10,corte(Y)+.02,(Z+.75+.35*ruido3(X,Y,Z,1.5,3))*.6])
implicito(esp,lo,hi,.021,c2)
implicito(lambda X,Y,Z:np.minimum.reduce([osso(X,Y,Z)-.31+.05*ruido3(X,Y,Z,2,4),corte(Y)-.28+.10*ruido3(X,Y,Z,3,8),-.55-Z+.3*ruido3(X,Y,Z,1.5,3),Z+2.18]),lo,hi,.04,med)
estudio((-1.6,-9,3.2),(0,0,.4),60); luz((2,-5,3),(0,0,1),200,(1,.9,.8),1); rende('osso',960,1160)
