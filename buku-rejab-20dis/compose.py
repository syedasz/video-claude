import sys
from PIL import Image, ImageFilter, ImageDraw, ImageOps
U='/mnt/user-data/uploads/'; C='/home/claude/video-claude/amalan-rejab/assets/img/'
out='assets/img/'
def card(bg, photo, rot, flip=False, top=860, maxw=520, maxh=760, cx=540):
    b=Image.open(C+bg).convert('RGB')
    if flip: b=ImageOps.mirror(b)
    p=Image.open(U+photo).convert('RGB')
    s=min(maxw/p.width, maxh/p.height); p=p.resize((int(p.width*s),int(p.height*s)),Image.LANCZOS)
    pad=16; w,h=p.width+2*pad,p.height+2*pad
    c=Image.new('RGBA',(w,h),(255,250,240,255)); c.paste(p,(pad,pad))
    m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1),28,fill=255); c.putalpha(m)
    c=c.rotate(rot,expand=True,resample=Image.BICUBIC)
    sh=Image.new('RGBA',(c.width+80,c.height+80),(0,0,0,0)); a=c.split()[3].point(lambda v:v*0.45)
    blk=Image.new('RGBA',c.size,(60,40,15,255)); blk.putalpha(a); sh.paste(blk,(40,60),blk); sh=sh.filter(ImageFilter.GaussianBlur(22))
    x=max(10,min(1070-c.width,cx-c.width//2)); y=top
    b=b.convert('RGBA'); b.alpha_composite(sh,(x-40,y-40)); b.alpha_composite(c,(x,y))
    return b.convert('RGB')
Image.open(C+'puasa.jpg').save(out+'1.jpg',quality=92)
card('quran.jpg','c8ba6655-image.jpg',-3,cx=290).save(out+'2.jpg',quality=92)
card('solat.jpg','304050e6-image.jpg',3,cx=860).save(out+'3.jpg',quality=92)
card('zikir.jpg','f478af1e-image.jpg',-3,cx=290).save(out+'4.jpg',quality=92)
card('quran.jpg','0909dd32-image.jpg',3,flip=True,cx=760,maxw=600,top=900).save(out+'5.jpg',quality=92)
card('puasa.jpg','dfc10917-image.jpg',-3,cx=770,maxw=580,top=900).save(out+'6.jpg',quality=92)
card('sedekah.jpg','d5c1da3a-image.jpg',3,cx=260,maxw=480).save(out+'7.jpg',quality=92)
