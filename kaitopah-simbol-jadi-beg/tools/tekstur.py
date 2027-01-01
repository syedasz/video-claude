# jubin tekstur kait (stitch V), lutsinar: gelap/terang di atas warna apa-apa
import numpy as np
from PIL import Image
W,H=54,33; S=2; nx,ny=6,6; w,h=W*nx*S,H*ny*S
Y,X=np.mgrid[0:h,0:w].astype(float)/S; Z=np.zeros((h,w)); rng=np.random.default_rng(3); TW=np.zeros((h,w))
for r in range(-1,ny+1):
    for c in range(-1,nx+2):
        rr=r%ny; j=np.random.default_rng(rr*50+c%nx).normal(0,1,4)
        ox=c*W+(W/2 if rr%2 else 0)+j[0]*.9; oy=r*H+H/2+j[1]*.9
        for s in(-1,1):
            a=s*(.62+j[2]*.03); dx,dy=X-(ox+s*12),Y-oy; u=dx*np.cos(a)+dy*np.sin(a)*1; u,v=(dx*np.sin(a)*-1+dy*np.cos(a)),(dx*np.cos(a)+dy*np.sin(a))
            q=1-(u/27)**2-(v/15.5)**2; z=np.sqrt(np.clip(q,0,None))*(1+.02*j[3]); m=z>Z; Z[m]=z[m]; TW[m]=np.sin((u+v*.9*s)*.95)[m]
Z=Z+TW*.035*(Z>.1)
k=lambda a:np.roll(a,1,1); gx=(np.roll(Z,-1,1)-np.roll(Z,1,1))*8; gy=(np.roll(Z,-1,0)-np.roll(Z,1,0))*8
n=1/np.sqrt(gx**2+gy**2+1); L=(gx*.35+gy*.55+1*.78)*n; L=.5*L+.5*np.clip(Z,0,1)**.6
d=np.clip((.74-L)*.75,0,.3); b=np.clip((L-.82)*.9,0,.22)
o=np.zeros((h,w,4),np.uint8); o[...,:3]=np.where((b>d)[...,None],[255,255,250],[70,30,20]); o[...,3]=np.maximum(d,b)*255
Image.fromarray(o).save('assets/img/kait.png',optimize=True); print(w,h)

