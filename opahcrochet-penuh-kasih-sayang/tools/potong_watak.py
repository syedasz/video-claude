# potong watak dan surih tulisan jenama daripada lencana asal (jalankan dari folder projek; hasil dalam folder semasa)
import cv2,numpy as np
im=cv2.imread('assets/asal/lencana.png')
boxes={'opah':(0,0),'beruang':(512,0),'tulip':(1024,0),'hati':(0,512),'arnab':(512,512),'kucing':(1024,512)}
# rect kandungan (x0,y0,x1,y1) relatif lencana, had bawah = atas teks
R={'opah':(66,22,448,372),'beruang':(88,22,420,371),'tulip':(70,14,428,378),'hati':(80,52,446,370),'arnab':(44,22,466,366),'kucing':(54,8,412,369)}
FG={'opah':[(190,60,330,230),(150,230,330,330),(200,330,420,362)],'beruang':[(160,70,350,170),(180,190,330,330)],'tulip':[(200,40,300,150),(90,120,190,200),(310,120,400,200),(165,285,345,318),(235,180,265,290)],'hati':[(110,100,390,230)],'arnab':[(190,50,330,180),(180,210,340,330)],'kucing':[(150,90,350,200),(250,240,390,350)]}
sheet=[]
for n,(x,y) in boxes.items():
    b=im[y:y+512,x:x+512].copy(); x0,y0,x1,y1=R[n]
    m=np.full((512,512),cv2.GC_BGD,np.uint8); m[y0:y1,x0:x1]=cv2.GC_PR_FGD
    lab=cv2.cvtColor(b,cv2.COLOR_BGR2LAB).astype(float)
    ring=lab[400:440,150:360].reshape(-1,3) if 0 else lab[448:470,180:330].reshape(-1,3)
    mu=ring.mean(0); d=np.sqrt((((lab-mu)*[.35,1,1])**2).sum(2)); d=cv2.GaussianBlur(d,(0,0),2)
    pb=(d<9)&(m==cv2.GC_PR_FGD); m[pb]=cv2.GC_PR_BGD
    for a in FG[n]: m[a[1]:a[3],a[0]:a[2]]=cv2.GC_FGD
    bg,fg=np.zeros((1,65)),np.zeros((1,65)); cv2.grabCut(b,m,None,bg,fg,8,cv2.GC_INIT_WITH_MASK)
    k=((m==1)|(m==3)).astype(np.uint8)
    c,l,s,_=cv2.connectedComponentsWithStats(k); keep=np.isin(l,[i for i in range(1,c) if s[i,4]>250]).astype(np.uint8)
    T={'tulip':17,'hati':20,'kucing':20,'arnab':14,'beruang':14}.get(n,0); pr=np.zeros((512,512),np.uint8)
    if n=='kucing': cv2.circle(pr,(316,288),84,1,-1)
    if n=='tulip': pr[266:340,146:356]=1; cv2.circle(pr,(251,180),13,1,-1); cv2.circle(pr,(187,223),13,1,-1); cv2.circle(pr,(312,216),13,1,-1)
    if n=='arnab': pr[40:362,150:360]=1
    d2=np.sqrt((((cv2.GaussianBlur(lab,(0,0),1.2)-mu)*[.3,1,1])**2).sum(2)); 
    if n=='hati': cv2.line(pr,(246,324),(350,168),1,50)
    Lb=cv2.GaussianBlur(lab,(0,0),.9); LL,aa,bb_=Lb[...,0],Lb[...,1],Lb[...,2]
    hue={'tulip':(aa>121)&(aa<143),'kucing':(bb_<124),'hati':(LL>165)&(aa<172)&(np.arange(512)[:,None]>284),'arnab':(aa<123)}.get(n)
    if hue is not None: keep[hue&(pr==0)]=0
    if n!='hati': keep[(d2<T)&(pr==0)]=0
    keep=cv2.morphologyEx(keep,cv2.MORPH_OPEN,np.ones((4,4),np.uint8)); c,l,s,_=cv2.connectedComponentsWithStats(keep); keep=np.isin(l,[i for i in range(1,c) if s[i,4]>900]).astype(np.uint8)
    inv=1-keep; c,l,s,_=cv2.connectedComponentsWithStats(inv); keep[np.isin(l,[i for i in range(1,c) if s[i,4]<120])]=1
    keep=cv2.morphologyEx(keep,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    S=3; B=cv2.resize(b,None,fx=S,fy=S,interpolation=cv2.INTER_LANCZOS4); B=cv2.addWeighted(B,1.5,cv2.GaussianBlur(B,(0,0),3),-.5,0)
    A=cv2.GaussianBlur(cv2.resize(keep.astype(np.float32),None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC),(0,0),S*1.1); A=np.clip((A-.55)/.25,0,1)
    o=np.dstack([B,(A*255).astype(np.uint8)])[y0*S:y1*S,x0*S:x1*S]
    cv2.imwrite(f'spr_{n}.png',o); print(n,o.shape)
    a=o[...,3:]/255.; c=(o[...,:3]*a+np.array([200,80,40])*(1-a)).astype(np.uint8); c=cv2.resize(c,(480,480*c.shape[0]//c.shape[1])); p=np.zeros((560,480,3),np.uint8);p[:min(560,len(c))]=c[:560]; sheet.append(p)
cv2.imwrite('spr.jpg',np.vstack([np.hstack(sheet[:3]),np.hstack(sheet[3:])]))
# tulisan jenama -> laluan vektor
b=im[350:445,60:455]; L=cv2.resize(cv2.cvtColor(b,cv2.COLOR_BGR2LAB)[...,0],None,fx=8,fy=8,interpolation=cv2.INTER_CUBIC); L=cv2.GaussianBlur(L,(0,0),5)
k=(L<95).astype(np.uint8); cs,h=cv2.findContours(k,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); cs=[c[:,0] for c in cs if cv2.contourArea(c)>900 and c[:,0,1].max()/4>60]
import json
def pth(c):
    q=np.stack([np.convolve(np.r_[c[-9:,j],c[:,j],c[:9,j]],np.ones(19)/19,'valid') for j in (0,1)],1)[::8]; return 'M'+'L'.join(f'{p[0]/4:.1f} {p[1]/4:.1f}' for p in q)+'Z'
bb=[(c[:,0].min(),c[:,0].max(),c[:,1].min(),c[:,1].max()) for c in cs]
outr=[i for i in range(len(cs)) if not any(j!=i and bb[j][0]<bb[i][0] and bb[j][1]>bb[i][1] and bb[j][2]<bb[i][2] and bb[j][3]>bb[i][3] for j in range(len(cs)))]
outr.sort(key=lambda i:bb[i][0]); H=[]
for i in outr:
    hs=[j for j in range(len(cs)) if j not in outr and bb[j][0]>bb[i][0] and bb[j][1]<bb[i][1]]
    H.append([pth(cs[i])+''.join(pth(cs[j]) for j in hs),round(float(bb[i][0]+bb[i][1])/8,1),round(float(bb[i][2]+bb[i][3])/8,1)])
json.dump(H,open('word.json','w')); print(len(H),[h[1:] for h in H])
