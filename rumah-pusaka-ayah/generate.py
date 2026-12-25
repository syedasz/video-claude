"""Motion teks + imej ikut sebutan. python3 generate.py sheet [saat ...] | r <frame_a> <frame_b> <out.mp4>"""
import json,sys,os,subprocess,numpy as np
from draw import *
W,H=1080,1920;FPS=30;DUR=106.4;NF=3192
ENV=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'envelope.json')))
F='Poppins'
WHITE=(1,1,1);RED=hx('FF5A4A');ROSE=hx('FF8FA3');BLUE=hx('4F86D9');NIGHT=hx('10183A');LITE=hx('FFE9A8');PURP=hx('8E3B6E')
PAL={'resah':('6A4490','23143A',CREAM,hx('FF9F8F')),'tahu':('345BA6','111B42',CREAM,GOLD),'sayang':('CF4C70','6E1B42',CREAM,hx('FFD98A')),
'marah':('DD4A30','74121F',CREAM,GOLD),'tenang':('2C9F8A','0C4548',CREAM,GOLD),'rumah':('FFD27A','EF8B3E',INK,hx('A3203F')),'senja':('E9743F','4A1B4E',CREAM,hx('FFE08A')),'malam':('2B3566','0B1026',CREAM,hx('FFB37A'))}
# babak: mula, palet, peralihan, kad. kad = (mula sebutan, tamat sebutan, 'baris|baris'); * di hadapan perkataan = ditekankan.
# Masa setiap perkataan dikira automatik ikut panjang perkataan dalam julat itu.
S=[(0, 'senja', None, [(0.02, 0.52, '*Dulu,'), (0.76, 2.6, 'bila Angah kata|nak balik|*rumah *Umi,'), (2.83, 4.25, 'semua orang|tahu rumah|*mana.')]),
(4.6, 'rumah', 'left', [(4.72, 6.32, 'Rumah|peninggalan|*arwah *Walid,')]),
(6.74, 'tenang', 'left', [(6.86, 8.6, 'tempat kami|*empat *beradik|membesar.')]),
(9.06, 'tahu', 'iris', [(9.18, 10.55, 'Rumah tu dah|*habis *bayar.')]),
(10.72, 'senja', 'up', [(10.84, 12.6, 'Dalam *geran|ada *empat *nama:'), (13.04, 13.5, '*Umi,'), (13.76, 14.38, '*Abang *Long,'), (14.63, 15.65, '*Angah|dan *Acik.')]),
(16.17, 'sayang', 'left', [(16.29, 17.7, 'Umi pula|*penjaga *Alang,'), (17.79, 19.3, 'adik kami yang|tak dapat *melihat'), (19.32, 20.7, 'dan tak boleh|*berjalan.')]),
(21.05, 'resah', 'left', [(21.17, 21.95, 'Kata|*Abang *Long,'), (21.98, 23.68, 'duit *tabung|keluarga dah|*tak *cukup'), (23.74, 26.02, 'untuk menampung|keperluan|*Umi dan *Alang.')]),
(26.4, 'tahu', 'left', [(26.52, 28.1, 'Jadi,|Abang Long|*cadangkan'), (28.12, 29.66, '*pembiayaan|*semula|rumah tu.')]),
(30.03, 'resah', 'left', [(30.15, 32.0, 'Sejak awal lagi|Angah|*tak *setuju.')]),
(32.29, 'rumah', 'iris', [(32.41, 34.5, 'Umi dah ada|*pencen *bulanan|arwah Walid.')]),
(34.85, 'tenang', 'left', [(34.97, 36.0, 'Pada|*kiraan *Angah,'), (36.13, 37.55, 'kalau kami|*anak-anak|tambah'), (37.57, 39.5, '*RM200 *seorang|setiap bulan,')]),
(39.71, 'sayang', 'left', [(39.83, 40.55, '*sepatutnya'), (40.63, 42.6, '*cukup untuk|belanja harian|Umi dan Alang.')]),
(42.91, 'rumah', 'iris', [(43.03, 44.6, 'Tak perlulah|kita *berhutang|*semula'), (44.64, 46.45, 'untuk rumah|yang dah|*habis *bayar.')]),
(46.79, 'malam', 'up', [(46.91, 48.45, 'Namun,|pembiayaan|semula'), (48.52, 49.67, 'tetap|*diteruskan.')]),
(50.1, 'tahu', 'left', [(50.22, 52.05, 'Angah dah terima|*bahagian *pusaka|Angah'), (52.12, 54.55, 'selepas ditolak|*hutang *Angah|dengan keluarga.')]),
(54.99, 'sayang', 'left', [(55.11, 56.95, 'Setahu Angah,|*duit *yang|*dipotong tu'), (57.0, 59.0, 'sepatutnya|diserahkan|*kepada *Umi.')]),
(59.42, 'resah', 'left', [(59.54, 60.16, '*Tapi'), (60.28, 62.0, 'apa yang|*dirancang|*tak *menjadi.')]),
(62.46, 'malam', 'iris', [(62.58, 65.08, 'Rumah pusaka|akhirnya|terpaksa *dijual.')]),
(65.5, 'malam', 'left', [(65.62, 67.1, 'Umi dan Alang|pula *terpaksa'), (67.12, 68.6, 'berpindah ke|*rumah *sewa.')]),
(69.0, 'tenang', 'iris', [(69.12, 71.42, 'Abang Long|kata dia akan|*bertanggungjawab.')]),
(71.78, 'sayang', 'left', [(71.9, 73.72, 'Angah *hargai|segala|*pengorbanan'), (73.75, 74.8, '*Abang *Long|selama ni.')]),
(75.2, 'malam', 'iris', [(75.32, 76.0, '*Cuma,'), (76.09, 77.6, 'kadang-kadang|Angah|*terfikir,')]),
(78.07, 'tenang', 'iris', [(78.19, 80.05, 'kalau dulu kita|*sama-sama|*hulurkan'), (80.1, 81.9, '*RM200|setiap *bulan,')]),
(82.2, 'rumah', 'iris', [(82.32, 83.95, 'mungkin *hari *ini|Umi dan Alang'), (84.0, 85.8, 'masih tinggal di|rumah *arwah|*Walid.')]),
(86.31, 'tahu', 'iris', [(86.43, 88.3, 'Dulu,|rumah tu dah|*habis *bayar.')]),
(88.72, 'malam', 'left', [(88.84, 89.4, '*Hari *ni,'), (89.64, 91.55, 'Umi dan Alang|terpaksa|*menyewa.')]),
(92.02, 'senja', 'iris', [(92.14, 94.25, 'Itulah yang paling|*terkilan|di hati *Angah.')]),
(95.08, 'sayang', 'iris', [(95.2, 95.65, '*Umi,'), (95.92, 97.85, 'di mana pun|Umi *tinggal|lepas ni,')]),
(98.16, 'tenang', 'left', [(98.28, 99.98, 'Angah harap|kita *adik-beradik'), (100.02, 101.95, '*sama-sama *jaga|Umi dan Alang.')]),
(102.5, 'senja', 'iris', [(102.62, 104.34, 'Itu|*tanggungjawab|kita *bersama.')])]
# SENI: (nombor lukisan dalam art(), padanan [(saat suara, saat animasi)]). None = lukisan guna saat suara terus.
SENI=[(0, [(0, 0), (0.68, 0.68), (2.58, 2.5), (2.83, 2.74), (4.25, 4.27)]),
(1, [(4.6, 4.6), (6.32, 6.33)]),
(2, [(6.74, 6.68), (8.6, 8.45)]),
(3, [(9.06, 8.97), (10.55, 10.44)]),
(4, None),
(16, [(16.17, 56.68), (17.7, 57.9), (20.7, 60.8)]),
(6, [(21.05, 18.17), (22.0, 18.25), (23.66, 20.0), (23.74, 20.02), (26.0, 21.98)]),
(7, [(26.4, 22.47), (28.1, 24.4), (29.66, 26.44)]),
(8, [(30.03, 26.9), (31.1, 27.5), (32.0, 28.64)]),
(26, None),
(9, [(34.85, 29.04), (36.0, 30.0), (36.13, 30.9), (37.75, 32.3), (39.5, 34.4)]),
(27, None),
(10, [(42.91, 34.86), (44.6, 36.6), (46.5, 38.1)]),
(11, [(46.79, 38.27), (48.45, 40.1), (49.65, 41.27)]),
(12, [(50.1, 41.76), (52.05, 43.93), (52.12, 44.05), (54.55, 46.4)]),
(13, [(54.99, 46.91), (56.9, 49.3), (59.0, 51.1)]),
(14, [(59.42, 51.5), (60.16, 52.14), (60.28, 52.34), (62.0, 54.02)]),
(15, [(62.46, 54.45), (65.05, 56.29)]),
(17, [(65.5, 60.96), (68.6, 62.89)]),
(18, [(69.0, 63.4), (71.42, 65.64)]),
(19, [(71.78, 66.17), (73.6, 68.1), (74.8, 69.61)]),
(20, [(75.2, 70.08), (76.0, 70.79), (76.09, 70.93), (77.6, 72.5)]),
(21, [(78.07, 73.49), (80.05, 75.45), (81.9, 77.13)]),
(22, [(82.2, 77.46), (83.95, 78.9), (85.8, 80.12)]),
(3, [(86.31, 8.97), (88.3, 10.44)]),
(28, None),
(29, None),
(23, [(95.08, 80.59), (95.2, 80.71), (95.65, 81.17), (95.92, 81.47), (97.85, 83.26)]),
(24, [(98.16, 83.6), (98.28, 83.72), (99.98, 85.5), (100.02, 85.52), (101.95, 87.24)]),
(25, [(102.5, 87.68), (102.62, 87.8), (104.34, 89.67)])]
def words_of(c):
    a,b,s=c;L=[[(w.lstrip('*'),w[0]=='*') for w in l.split()] for l in s.split('|')];n=[len(w)+1.5 for l in L for w,_ in l];T=sum(n);o=[];p=0;k=0
    for l in L:
        r=[]
        for w,e in l:r.append((a+(b-a)*p/T,w,e));p+=n[k];k+=1
        o.append(r)
    return o
S=[(a,p,m,[(max(a,c[0]-.1) if j else a,words_of(c)) for j,c in enumerate(k)]) for a,p,m,k in S]
N=len(S);HITS=sorted(w[0] for s in S for k in s[3] for l in k[1] for w in l if w[2])
def hit(t,k=7):return max([exp(-k*(t-h)) for h in HITS if 0<=t-h<1] or [0])
def pop(t,s,d=.35):return back((t-s)/d) if t>s else 0
_b={}
def bg(i):
    k=S[i][1]
    if k not in _b:
        y,x=np.mgrid[0:H,0:W].astype(np.float32);d=np.clip(np.hypot((x-540)/980,(y-1180)/1200),0,1)[...,None];a,b=[np.array(hx(q))*255 for q in PAL[k][:2]];o=np.zeros((H,W,4),np.uint8)
        o[...,:3]=np.clip(a*(1-d)+b*d+np.random.default_rng(3).normal(0,3,(H,W,1)),0,255)[...,::-1];_b[k]=C.ImageSurface(C.FORMAT_RGB24,W,H,bytearray(o.tobytes()),W*4)
    return _b[k]
def txt(g,s,x,y,sz,co,a=1):
    c=g.c;c.select_font_face(F,0,1);c.set_font_size(sz);w=c.text_extents(s)[4];g.col(co,a);c.move_to(x-w/2,y);c.show_text(s)
class P:
    def __init__(s,g,x,y,r=0,k=1,ky=None):s.g,s.a=g,(x,y,r,k,k if ky is None else ky)
    def __enter__(s):
        c=s.g.c;x,y,r,k,ky=s.a;f=lambda v:v if abs(v)>.001 else .001;c.save();c.translate(x,y);c.rotate(r);c.scale(f(k),f(ky))
    def __exit__(s,*_):s.g.c.restore()
class A:
    """lapisan separa lut sinar"""
    def __init__(s,g,a):s.g,s.a=g,a
    def __enter__(s):s.g.c.push_group()
    def __exit__(s,*_):s.g.c.pop_group_to_source();s.g.c.paint_with_alpha(cl(s.a))
# ---- alat lukisan
REACH=((-15,-60),(-14,-44));GIVE=((16,-64),(27,-66));TAKE=((-16,-62),(-27,-66));DOWN=((15,-60),(14,-44))
UP=(((-15,-70),(-22,-92)),((15,-70),(22,-92)));KAYU=hx('8A5138');TEH=hx('B5662B');TK=hx('FFF6EA');SAMBAL=hx('C7261B');IKAN=hx('D98A34')
def bayi(g,x,y,k,t):
    with P(g,x,y,.05*sin(t*3),k):g.path((-50,-22),[(-30,-52,60,-44,74,0),(66,40,-20,48,-50,22),(-60,6,-60,-8,-50,-22)],hx('BFE3F7'));g.circ(-38,-4,31,SKIN);g.line([(-50,-2),(-44,2),(-39,-2)],4,INK);g.line([(-33,-2),(-28,2),(-22,-2)],4,INK);g.circ(-36,12,5,RED);g.circ(-38,-33,9,INK)
def bulan(g,x,y,r,co=CREAM):
    c=g.c;g.glow(x,y,r*3.4,co,.4);c.push_group();g.circ(x,y,r,co);c.set_operator(C.OPERATOR_DEST_OUT);g.circ(x+r*.44,y-r*.22,r*.86,(0,0,0));c.set_operator(C.OPERATOR_OVER);c.pop_group_to_source();c.paint()
def cloud(g,x,y,k,co,a=1):
    with A(g,a):
        for X,Y,R in((-190,10,80),(-100,-50,110),(30,-80,130),(150,-20,100),(220,30,66),(0,30,110)):g.circ(x+X*k,y+Y*k,R*k,co)
        g.rr(x-250*k,y+10*k,520*k,86*k,42*k,co)
def drift(g,t,x,y,n=6,co=RED,s0=0,sp=95):
    for q in range(n):
        d=((t-s0)*.55+q/n)%1
        if t-s0>q*.12:heart(g,x+((q*71)%5-2)*70+22*sin(d*7+q),y-d*sp*5,(20+7*(q%3))*sin(pi*d)**.6,co,1-d*.6,.2*sin(d*6+q),0)
def flower(g,x,y,k,co=ROSE,r=0,stem=1):
    with P(g,x,y,r,k):
        if stem:g.line([(0,0),(4,60),(0,120)],9,hx('2F8F5C'));g.circ(22,70,16,hx('3FA86C'),1,1.4,.7)
        for q in range(6):g.circ(26*cos(q*pi/3),26*sin(q*pi/3),20,co)
        g.circ(0,0,17,GOLD)
def ground(g,y,co,a=1):g.poly([(-90,y),(1170,y),(1170,2050),(-90,2050)],co,a)
def halo(g,x,y,t,a=1,n=12,r=1900):
    for q in range(n):b=q*2*pi/n+t*.18;g.poly([(x,y),(x+r*cos(b),y+r*sin(b)),(x+r*cos(b+.24),y+r*sin(b+.24))],LITE,.13*a)
def heart(g,x,y,r,co=RED,a=1,rot=0,shine=1):
    with P(g,x,y,rot,r):
        g.path((0,-.38),[(.12,-.95,1.02,-.92,1,-.2),(.98,.35,.35,.6,0,.98),(-.35,.6,-.98,.35,-1,-.2),(-1.02,-.92,-.12,-.95,0,-.38)],co,a)
        if shine:g.path((-.72,-.3),[(-.7,-.55,-.5,-.66,-.36,-.62),(-.52,-.5,-.6,-.4,-.58,-.2),(-.62,-.14,-.72,-.18,-.72,-.3)],mix(co,WHITE,.45),a)
def hill(g,y,amp,co,ph=0,f=210):g.poly([(-90,2050)]+[(x,y+amp*sin(x/f+ph)) for x in range(-90,1190,20)]+[(1170,2050)],co)
def house(g,x,y,k,lit=1,wall=hx('F4DDBB'),roof=hx('B5483A')):
    with P(g,x,y,0,k):
        if lit>0:g.glow(0,-110,300,LITE,.5*lit)
        g.rr(-130,-190,260,190,4,wall);g.poly([(-172,-182),(0,-330),(172,-182)],roof);g.rr(-28,-112,62,112,6,hx('7A3E2C'));g.circ(20,-54,5,GOLD)
        for X in(-100,56):g.rr(X,-140,50,56,5,mix(hx('3A4468'),hx('FFD25E'),lit));g.line([(X+25,-140),(X+25,-84)],4,wall)
def ibu(g,x,y,h,co=hx('8E3B6E'),tud=ROSE,arms=((-15,-58),(-13,-42)),armr=((15,-58),(13,-42))):
    with P(g,x,y,0,h/100):
        g.rr(-6,-4,5,5,2,INK);g.rr(1,-4,5,5,2,INK);g.line([(-8,-70),*arms],6.4,mix(co,INK,.15));g.circ(*arms[-1],3.2,SKIN)
        g.path((-9,-76),[(-13,-50,-14,-20,-16,-3),(-6,-1,6,-1,16,-3),(14,-20,13,-50,9,-76)],co);g.line([(8,-70),*armr],6.4,mix(co,WHITE,.12));g.circ(*armr[-1],3.2,SKIN)
        g.path((0,-101),[(11,-101,12,-88,11,-78),(15,-68,12,-62,0,-58),(-12,-62,-15,-68,-11,-78),(-12,-88,-11,-101,0,-101)],tud);g.circ(0,-88,6.6,SKIN,1,.92,1.08)
def jam(g,x,y,r,h1,m1,sek=None):
    """muka jam; sek=(mula,akhir) sektor masa emas"""
    c=g.c;g.circ(x+10,y+16,r*1.09,INK,.22);g.circ(x,y,r*1.09,GOLD);g.circ(x,y,r,CREAM)
    if sek and sek[1]>sek[0]:c.new_path();c.move_to(x,y);c.arc(x,y,r*.94,sek[0],sek[1]);c.close_path();g.col(hx('FFC93C'),.85);c.fill()
    for q in range(12):b=q*pi/6;s=.8 if q%3==0 else .87;g.line([(x+r*.94*cos(b),y+r*.94*sin(b)),(x+r*s*cos(b),y+r*s*sin(b))],r*.045 if q%3==0 else r*.024,INK)
    g.line([(x,y),(x+r*.5*cos(h1),y+r*.5*sin(h1))],r*.075,INK);g.line([(x,y),(x+r*.76*cos(m1),y+r*.76*sin(m1))],r*.045,INK);g.circ(x,y,r*.07,RED)
def lampu(g,x,y,k,on=1):
    if on:g.glow(x,y+40*k,420*k,LITE,.75*on)
    g.line([(x,y-240*k),(x,y-30*k)],6,INK);g.poly([(x-70*k,y+20*k),(x+70*k,y+20*k),(x+38*k,y-42*k),(x-38*k,y-42*k)],RED);g.circ(x,y+22*k,20*k,CREAM,on,1,.7)
def sit(g,x,y,h,shirt=CORAL,pants=NAVY,up=0):
    with P(g,x,y,0,h/100):
        for e in(-1,1):g.line([(e*5,-9),(e*14,-27),(e*8,-4)],8.6,mix(pants,WHITE,.05*(e+1)));g.line([(e*8,-3),(e*12,-2)],5.4,INK)
        g.path((-11,-46),[(-13,-32,-11,-14,-10,-6),(10,-6),(11,-14,13,-32,11,-46),(5,-50,-5,-50,-11,-46)],shirt)
        for e in(-1,1):g.line([(e*10,-42),(e*17,-28),(e*3,-19)],6.4,mix(shirt,INK if e<0 else WHITE,.12))
        g.circ(0,-20,3.4,SKIN);Y=-55-4*up;g.line([(0,-48),(0,Y+4)],6,SKIN);g.circ(0,Y,8.2,SKIN,1,.94,1.08);c=g.c;c.new_path();c.arc(0,Y-1.6,9,pi*.92,pi*2.08);c.curve_to(5,Y-4+4*(1-up),-5,Y-4+4*(1-up),-8.6,Y);c.close_path();g.col(INK);c.fill()
def stars(g,t,a=1,n=46,y1=1500):
    for q in range(n):
        x=(q*397)%1080;y=760+(q*241)%(y1-760);g.circ(x,y,2.2+(q%4),CREAM,a*(.35+.35*sin(t*2+q*1.7)))
def tangan(g,x,y,k,d,co,r=0):
    """tangan besar; d=1 datang dari kiri, d=-1 dari kanan; (x,y) = tapak tangan"""
    with P(g,x,y,r,k):
        D=mix(SKIN,INK,.14);g.line([(-d*900,150),(-d*150,26)],150,co);g.line([(-d*190,32),(-d*150,26)],162,mix(co,WHITE,.18));g.line([(-d*130,22),(-d*20,8)],84,SKIN)
        for q in(2,1,0):g.line([(d*20,14-q*10),(d*92,20-q*13),(d*158,2-q*15)],30,D if q else SKIN)
        g.circ(d*4,4,52,SKIN,1,1.2,.86);g.line([(-d*18,-22),(d*26,-66),(d*74,-70)],31,SKIN)
def tick(g,x,y,k):
    if k>.02:
        with P(g,x,y,0,k):g.circ(0,0,46,hx('2F9F7C'));g.line([(-20,2),(-5,18),(22,-16)],12,WHITE)
def tree(g,x,y,k,t,co):
    if k<=0:return
    with P(g,x,y,.012*sin(t*1.5),k):
        g.path((-26,0),[(-14,-120,-18,-220,-10,-330),(12,-330),(18,-220,16,-120,30,0)],hx('6E3F2C'));g.line([(0,-190),(74,-300)],16,hx('6E3F2C'));g.line([(0,-230),(-70,-320)],14,hx('6E3F2C'))
        for X,Y,R in((-110,-360,96),(100,-350,104),(0,-440,128),(-52,-330,84),(60,-400,90)):g.circ(X,Y,R,mix(co,INK,.12) if R<100 else co)
        for q in range(9):g.circ(-140+(q*83)%280,-480+(q*61)%190,11,mix(co,WHITE,.35),.7)
def wajah(g,x,y,k,s,look,t,tud=ROSE):
    """potret isteri; s = senyuman 0..1, look = arah mata"""
    with P(g,x,y,.03*sin(t*1.6)*s,k):
        D=mix(tud,INK,.22)
        g.path((0,-222),[(150,-222,206,-120,190,20),(186,120,330,190,380,620),(-380,620),(-330,190,-186,120,-190,20),(-206,-120,-150,-222,0,-222)],tud)
        g.path((-150,110),[(-90,250,90,250,150,110),(200,240,90,350,-30,360),(-120,350,-190,230,-150,110)],mix(tud,INK,.12));g.line([(-150,250),(-40,330),(90,310)],7,D,.5)
        g.circ(0,-6,142,D,1,.97,1.16);g.circ(0,0,130,SKIN,1,.95,1.15);g.circ(0,-28,18,mix(SKIN,WHITE,.18),.0)
        for e in(-1,1):
            g.circ(e*78,52,34,RED,.34*s);b=1 if t%2.7>.13 else .1;h=cl((s-.75)*4)
            g.line([(e*84,-66-12*s+6*(1-s)),(e*56,-78-12*s+4*(1-s)),(e*28,-74-(1-s)*8)],8,INK)
            if h<.5:g.circ(e*54,-18,25,WHITE,1,1,.82*b);g.circ(e*54+look*10,-18,14,INK,1,1,b);g.circ(e*54+look*10+5,-24,4.5,WHITE,b)
            else:g.line([(e*54+26*cos(q*pi/8),-8-24*sin(q*pi/8)) for q in range(9)],9,INK)
        g.line([(0,2),(8,30),(-4,34)],5,mix(SKIN,INK,.3))
        if s<.5:g.line([(-34+q*6.8,80+(s*30-4*(1-s*2))*sin(q*pi/10)) for q in range(11)],8,hx('8E3A36'))
        else:
            o=cl((s-.5)*2);g.path((-52*o-20*(1-o),70),[(-30,74,30,74,52*o+20*(1-o),70),(44,70+66*o,-44,70+66*o,-52*o-20*(1-o),70)],hx('8E3A36'));g.path((-40*o,75),[(-20,78,20,78,40*o,75),(30,75+20*o,-30,75+20*o,-40*o,75)],WHITE)
def wsit(g,x,y,h,co=PURP,tud=ROSE,arm=((-17,-30),(-24,-36))):
    with P(g,x,y,0,h/100):
        g.path((-9,-48),[(-13,-30,-13,-18,-15,-10),(-22,-8,-24,-2,-22,0),(20,0),(20,-12,12,-30,9,-48)],co);g.rr(-20,-3,12,4,2,INK)
        g.line([(8,-42),(13,-28),(3,-20)],6.2,mix(co,WHITE,.12));g.line([(-8,-42),*arm],6.2,mix(co,INK,.15));g.circ(*arm[-1],3.2,SKIN)
        g.path((0,-73),[(11,-73,12,-60,11,-50),(15,-40,12,-34,0,-30),(-12,-34,-15,-40,-11,-50),(-12,-60,-11,-73,0,-73)],tud);g.circ(0,-60,6.6,SKIN,1,.92,1.08)
# ---- alat lukisan projek ini
LONG,ANGAH,ALANG,ACIK=hx('3C6FB4'),CORAL,hx('E0A030'),hx('3E9A74');DIN=hx('F6E3C0');BMB=hx('9C3F35');MALAP=hx('3A4468')
N2=((-15,-60),(-14,-44)),((15,-60),(14,-44));HULUR=((-15,-60),(-14,-44)),((16,-62),(29,-60));PELUK=((-15,-60),(-14,-44)),((16,-70),(28,-73))
def org(g,x,y,h,co,arms=N2,walk=None,d=1,lean=0):g.man(x,y,h,d,arms,walk,0,lean,co,NAVY)
def umi(g,x,y,h,arm=N2,lean=0):
    with P(g,x,y,lean,h/100):ibu(g,0,0,100,PURP,ROSE,*arm)
def label(g,x,y,s,k=1,co=CREAM,ink=INK,sz=38):
    if k<=.02:return
    c=g.c;c.select_font_face(F,0,1);c.set_font_size(sz);w=c.text_extents(s)[4]+46
    with P(g,x,y,0,k):g.rr(-w/2,-sz*.82,w,sz*1.64,sz*.8,co);txt(g,s,0,sz*.35,sz,ink)
def kerusi(g,x,y,h,co=ALANG,d=1,roll=0):
    """Alang duduk di kerusi roda, pandangan sisi; pemegang tolak di (-26,-64)"""
    c=g.c
    with P(g,x,y,0,h/100):
        c.scale(d,1);M=hx('5B6377');R=hx('C9D2E0')
        g.line([(-26,-64),(-18,-62),(-15,-28),(14,-28),(20,-8),(28,-7)],3,M)
        g.line([(-3,-33),(17,-34),(21,-11)],8.4,NAVY);g.line([(21,-9),(28,-9)],5,INK);g.line([(-15,-30),(12,-28)],5,mix(M,INK,.3))
        g.line([(-5,-66),(-4,-72)],6,SKIN);g.path((-14,-62),[(-17,-50,-16,-38,-13,-29),(6,-29),(7,-42,8,-55,4,-64),(-2,-68,-9,-67,-14,-62)],co)
        g.line([(-3,-58),(3,-42),(15,-39)],6.2,mix(co,WHITE,.15));g.circ(16,-39,3.4,SKIN)
        g.circ(-4,-79,8.2,SKIN,1,.94,1.08);c.new_path();c.arc(-4.3,-80.5,8.9,pi*.9,pi*2.02);c.curve_to(1,-83,-7,-84,-12.4,-77);c.close_path();g.col(INK);c.fill()
        g.ring(-9,-20,19,3,INK);g.ring(-9,-20,15.5,1.2,R);[g.line([(-9,-20),(-9+15*cos(roll+q*pi/4),-20+15*sin(roll+q*pi/4))],.8,R) for q in range(8)];g.circ(-9,-20,2.6,M);g.ring(20,-5,4.4,2.2,INK)
def tolak(g,x,y,h,roll=0,walk=0):
    """Umi menolak kerusi roda Alang; x = kerusi"""
    umi(g,x-.47*h,y-4*abs(sin(walk)),h,(((-13,-60),(6,-62)),((14,-60),(24,-62))),.03);kerusi(g,x,y,h*.97,ALANG,1,roll)
def ayahrumah(g,x,y,k,lit=1,t=0):
    """rumah ayah: serambi, lampu gantung, bumbung merah"""
    W_=mix(MALAP,DIN,.35+.65*lit);B=mix(hx('38203A'),BMB,.35+.65*lit);T=mix(INK,KAYU,.4+.6*lit)
    with P(g,x,y,0,k):
        if lit>0:g.glow(-20,-120,430,LITE,.6*lit)
        g.rr(-210,-190,420,190,4,W_);g.poly([(-262,-180),(-150,-318),(150,-318),(262,-180)],B);g.poly([(-262,-180),(262,-180),(262,-164),(-262,-164)],mix(B,INK,.25))
        for q in range(5):g.line([(-150+q*75,-316),(-228+q*114,-184)],4,mix(B,INK,.18))
        g.rr(-40,-124,80,124,4,T);g.circ(26,-60,5,GOLD);win=mix(hx('1C2444'),hx('FFD25E'),lit)
        for X in(-172,82):g.rr(X,-134,90,74,5,win);g.line([(X+45,-134),(X+45,-60)],5,W_);g.line([(X,-97),(X+90,-97)],5,W_);g.rr(X-6,-62,102,9,3,T)
        for X in(-232,222):g.line([(X,-168),(X,0)],12,mix(W_,WHITE,.3))
        g.rr(-250,-6,500,20,4,mix(W_,INK,.3));s=.12*sin(t*1.7)
        with P(g,0,-164,s,1):
            if lit>0:g.glow(0,28,110,LITE,.9*lit)
            g.line([(0,0),(0,16)],3,INK);g.circ(0,28,12,mix(hx('4A5070'),hx('FFF1BE'),lit))
def flat(g,x,y,k,lit=1):
    """rumah sewa: blok kecil"""
    with P(g,x,y,0,k):
        g.rr(-150,-420,300,420,6,hx('AEB9D0'));g.rr(-162,-436,324,26,5,hx('6E7A98'))
        for r in range(3):
            for q in range(3):g.rr(-124+q*90,-384+r*98,62,58,4,LITE if (r,q)==(2,0) and lit else hx('4C587C'))
        g.rr(-34,-86,68,86,4,hx('5B4A5E'));g.circ(20,-42,5,GOLD)
def nota(g,x,y,k,r=0,s='RM200',a=1):
    if k<=.02:return
    with A(g,a) if a<1 else P(g,0,0):
        with P(g,x,y,r,k):g.rr(-96,-48,192,96,12,INK,.18);g.rr(-100,-54,200,100,12,hx('58B58A'));g.rr(-90,-44,180,80,8,hx('CFF0DC'));txt(g,s,0,13,44,hx('14523C'))
def syiling(g,x,y,r=26,a=1):g.circ(x,y,r,hx('C98A1E'),a);g.circ(x,y-3,r*.92,GOLD,a);g.ring(x,y-3,r*.6,3,hx('C98A1E'),a)
def balang(g,x,y,k,v,s='TABUNG'):
    with P(g,x,y,0,k):
        for q in range(int(v*35+.5)):r_=q//7;syiling(g,-120+(q%7)*40+(r_%2)*10-5,-30-r_*48,27)
        g.rr(-165,-330,330,330,50,hx('DCEBFA'),.26);g.line([(-138,-270),(-138,-60)],12,WHITE,.6);g.rr(-140,-368,280,50,14,KAYU);g.rr(-104,-216,208,64,12,CREAM);txt(g,s,0,-172,40,INK)
def kertas(g,x,y,k,tajuk,r=0,w=520,h=640,co=TEAL):
    P_=P(g,x,y,r,k);P_.__enter__();g.rr(-w/2+12,-h/2+16,w,h,18,INK,.22);g.rr(-w/2,-h/2,w,h,18,hx('FFFAEE'));g.rr(-w/2,-h/2,w,96,18,co);g.rr(-w/2,-h/2+50,w,46,2,co);txt(g,tajuk,0,-h/2+66,46,CREAM);return P_
def bank(g,x,y,k):
    with P(g,x,y,0,k):
        g.poly([(-180,-250),(0,-350),(180,-250)],hx('E8EDF6'));g.rr(-180,-252,360,34,3,hx('C5CFE0'));[g.rr(X,-218,42,180,4,hx('E8EDF6')) for X in(-150,-64,22,108)];g.rr(-190,-40,380,40,4,hx('C5CFE0'));txt(g,'BANK',0,-268,40,INK)
def rantai(g,x,y,R,ry,v):
    n=22
    for q in range(int(n*v)):b=pi*q/(n-1);X,Y=x-R*cos(b),y+ry*sin(b);g.ring(X,Y,15,7,hx('C5CFE0') if q%2 else hx('8D99B5'))
def cap(g,x,y,s,co,k,r=-.16,sz=72):
    if k<=0:return
    c=g.c;c.select_font_face(F,0,1);c.set_font_size(sz);w=c.text_extents(s)[4]+70
    with P(g,x,y,r,k):g.rr(-w/2,-sz*.85,w,sz*1.7,16,CREAM,.94);c.set_line_width(10);g.rr(-w/2+10,-sz*.85+10,w-20,sz*1.7-20,10,co);g.rr(-w/2+18,-sz*.85+18,w-36,sz*1.7-36,7,CREAM);txt(g,s,0,sz*.35,sz,co)
def songkok(g,x,y,h):
    with P(g,x,y,0,h/100):g.path((-9.4,-93),[(-9,-104),(-3,-106,3,-106,9,-104),(9.4,-93),(3,-95,-3,-95,-9.4,-93)],INK)
def buih(g,x,y,rx,ry,co=CREAM,ekor=()):
    g.circ(x,y,rx,co,.95,1,ry/rx);[g.circ(X,Y,r,co,.95) for X,Y,r in ekor]
def kotak(g,x,y,k,s='',co=hx('D9A25E')):
    with P(g,x,y,0,k):g.rr(-100,-140,200,140,6,co);g.rr(-100,-140,200,26,6,mix(co,INK,.12));g.rr(-14,-140,28,140,1,mix(co,WHITE,.35));txt(g,s,0,-44,36,INK) if s else 0
def keluarga(g,y,h,v=1):
    """tiga beradik mengapit Umi dan Alang"""
    org(g,150,y-20,h,LONG,PELUK);org(g,930,y-20,h*.97,ACIK,PELUK,None,-1);org(g,752,y-34,h*.99,ANGAH,PELUK,None,-1);umi(g,352,y,h*.92,(((-13,-60),(-6,-48)),((14,-62),(25,-60))));kerusi(g,560,y+6,h*.9)
def art(i,g,t,u,e):
    c=g.c
    if i==0: # Angah balik ke rumah Umi
        g.glow(780,1080,520,hx('FFD98A'),.6);g.circ(250,930,80,hx('FFF1BE'));cloud(g,700+12*sin(t),900,.45,CREAM,.35);hill(g,1480,26,hx('A63F5A'),.5);tree(g,960,1610,1.2,t,hx('CF6A50'));ayahrumah(g,690,1620,1.15,1,t);ground(g,1616,hx('5A2350'));g.path((-260,2050),[(160,1720,520,1720,650,1622),(740,1622),(700,1780,520,1820,360,2050)],hx('E9A86A'))
        s=sm(u/2.5);w=t*1.7 if s<.99 else None;org(g,90+210*s,1850-6*abs(sin(t*5.3))*(s<.99),500-30*s,ANGAH,(((-15,-60),(-14,-44)),((15,-60),(17,-44))) if t<2.7 else (((-15,-60),(-14,-44)),((17,-74),(30,-82))),w);label(g,300,1905,'Angah',pop(t,.95)) if t>2.4 else 0
        for q in range(3):
            k=pop(t,2.85+q*.22)
            if k>0:
                X=(430,690,950)[q];Y=(1120,1010,1120)[q]-10*abs(sin(t*4+q))
                with P(g,X,Y,0,k):g.poly([(-34,14),(34,14),(0,84)],RED);g.circ(0,0,42,RED);g.circ(0,0,17,CREAM)
    elif i==1: # peninggalan arwah ayah
        g.circ(170,930,70,hx('FFF6DC'));hill(g,1470,22,hx('E59A45'),.4);tree(g,130,1600,1.3,t,hx('7DA24C'));ayahrumah(g,600,1640,1.62,1,t);ground(g,1636,hx('B9642C'))
        a=sm(u/.5)*(.92-.5*sm((t-6.0)/.7));g.glow(250,1540,360,CREAM,.8*a)
        with A(g,a):org(g,250,1830,600,CREAM,PELUK);songkok(g,250,1830,600);label(g,250,1885,'Walid',1,sz=42)
        [g.circ(250+110*sin(q*2.1+t),1780-((t*90+q*110)%620),7,CREAM,.7*sm(u/.5)) for q in range(7)]
    elif i==2: # empat beradik membesar
        g.circ(870,930,80,hx('FFF1BE'));cloud(g,280+14*sin(t),930,.5,WHITE,.7);hill(g,1460,24,hx('3E9A74'),.4);tree(g,930,1600,1.15,t,hx('6CC070'));ayahrumah(g,520,1560,1.3,1,t);ground(g,1556,hx('2F7F62'))
        kx,ky=250+60*sin(t*1.8),1050+30*cos(t*2.2);g.line([(188,1640),(215,1330),(kx,ky)],3,CREAM);g.poly([(kx,ky-60),(kx+46,ky),(kx,ky+66),(kx-46,ky)],RED);g.line([(kx,ky-60),(kx,ky+66)],4,CREAM)
        for q,(co,h) in enumerate(((LONG,470),(ANGAH,420),(ALANG,370),(ACIK,325))):
            k=pop(t,6.9+q*.2);X=(190,425,650,865)[q]
            if k>0:org(g,X,1850-14*abs(sin(t*4+q))*(t>7.8),h*min(k,1.05),co,(((-15,-62),(-14,-44)),((15,-70),(6,-88))) if q==0 else ((((-15,-70),(-22,-92)),((15,-70),(22,-92))) if t>7.8+q*.1 and q!=2 else N2));label(g,X,1892,('Abang Long','Angah','Alang','Acik')[q],k,sz=34)
    elif i==3: # habis bayar
        g.glow(540,1300,620,LITE,.45);ground(g,1700,hx('0C1536'));ayahrumah(g,540,1710,1.75,1,t);k=pop(t,9.85,.3);cap(g,540,1130,'HABIS BAYAR',hx('2F9F7C'),k*(1+.5*max(0,1-(t-9.85)*6)) if k>0 else 0,-.1,84)
        for q in range(14):
            d=cl((t-9.95)/1.0)
            if 0<d<1:b=q*2*pi/14;g.circ(540+(280+260*eo(d))*cos(b),1130+(120+220*eo(d))*sin(b),12*(1-d),GOLD if q%2 else CREAM)
    elif i==4: # nama dalam geran
        g.glow(540,1330,640,LITE,.3)
        with P(g,0,30*(1-back(u/.4)),0,1):
            p=kertas(g,540,1330,1,'GERAN',-.02,820,1000,hx('8A5138'))
            with P(g,300,-420,0,.32):ayahrumah(g,0,40,1,1,t)
            for q,(s,co,st) in enumerate((('Umi',ROSE,13.06),('Abang Long',LONG,13.8),('Angah',ANGAH,14.67),('Acik',ACIK,15.25))):
                Y=-300+q*200;g.line([(-350,Y+92),(350,Y+92)],3,hx('D8C9AC'));k=pop(t,st,.28)
                if k>0:
                    with P(g,-270,Y,0,k):
                        g.circ(0,0,62,mix(co,WHITE,.65));g.circ(0,-4,32,SKIN);g.path((-46,42),[(-40,18,40,18,46,42),(20,64,-20,64,-46,42)],co)
                        if q==0:g.c.new_path();g.path((-40,40),[(-48,-30,-34,-52,0,-52),(34,-52,48,-30,40,40),(20,52,-20,52,-40,40)],ROSE);g.circ(0,-6,28,SKIN)
                        else:c.new_path();c.arc(0,-10,35,pi*.95,pi*2.05);c.curve_to(20,-22,-20,-24,-34,-6);c.close_path();g.col(INK);c.fill()
                    c.select_font_face(F,0,1);c.set_font_size(66);g.col(INK,cl(k));c.move_to(-170,Y+24);c.show_text(s);tick(g,320,Y,.8*pop(t,st+.12))
            p.__exit__()
    elif i==5: # Abang Long beritahu
        stars(g,t,.5,30,1300);lampu(g,540,1080,1,1);ground(g,1740,hx('070B1C'));org(g,250,1800,640,LONG,(((-15,-60),(-14,-44)),((17,-64),(29,-66+3*sin(t*6)))));org(g,840,1800,620,ANGAH,N2,None,-1);g.rr(400,1540,290,24,8,KAYU);g.rr(440,1560,20,240,4,KAYU);g.rr(630,1560,20,240,4,KAYU);kertas(g,545,1522,.2,'',0,520,120).__exit__();label(g,250,1860,'Abang Long',pop(t,16.95));label(g,840,1860,'Angah',pop(t,17.1))
        k=pop(t,17.45)
        if k>0:
            with P(g,430,1200,0,k):g.rr(-130,-66,260,120,50,CREAM);g.poly([(-90,40),(-30,46),(-110,100)],CREAM);[g.circ(-56+q*56,-6-10*max(0,sin(t*8-q)),13,INK) for q in range(3)]
    elif i==6: # duit tabung tak cukup
        g.glow(540,1400,600,LITE,.25);ground(g,1780,hx('160A26'));v=1-.86*sm((t-18.4)/1.5);b=sm((t-20.0)/.45);balang(g,540-250*b,1790,1.5-.35*b,v)
        for q in range(4):
            d=((t-18.3)*1.1+q/4)%1
            if t<20.2:syiling(g,540+(-1)**q*(180+260*d),1330-260*sin(pi*d)+260*d,26,1-d)
        if b>0:
            for q,(s,co) in enumerate((('Ubat',RED),('Makan',GOLD),('Bil',BLUE))):
                k=pop(t,20.15+q*.22)
                if k>0:
                    with P(g,800,1040+q*215,.03*sin(t*3+q),k):
                        g.rr(-190,-84,380,168,30,CREAM);txt(g,s,58,20,58,INK)
                        with P(g,-114,0,0,1):
                            if q==0:g.rr(-30,-44,60,92,12,co);g.rr(-24,-60,48,20,5,WHITE);g.rr(-20,-8,40,12,2,WHITE);g.rr(-6,-22,12,40,2,WHITE)
                            elif q==1:g.path((-52,-4),[(-44,52,44,52,52,-4)],RED);g.circ(0,-6,46,WHITE,1,1,.42);[g.line([(X,-34),(X+8*sin(t*5),-60)],5,hx('B9C7C2')) for X in(-16,14)]
                            else:g.rr(-38,-52,76,104,6,co);[g.line([(-22,Y),(22,Y)],6,WHITE) for Y in(-28,-6,16)];g.line([(-22,36),(4,36)],6,WHITE)
    elif i==7: # cadang pembiayaan semula
        g.glow(540,1300,600,LITE,.3);ground(g,1700,hx('0C1536'));v=sm((t-24.5)/1.2)
        org(g,170,1830,560,LONG,(((-15,-60),(-14,-44)),((17,-66),(30,-70))));label(g,170,1885,'Abang Long',pop(t,22.8));bank(g,830,1700,1.15)
        with P(g,480+150*v,1500-330*sin(pi*min(v,.62)),0,1):ayahrumah(g,0,0,.72-.1*v,1,t)
        k=pop(t,24.75)
        if k>0:
            for d in(0,1):
                c.save();c.translate(700,1010);c.rotate(d*pi+t*1.4);c.scale(k,k);c.new_path();c.set_line_width(24);c.set_line_cap(1);c.arc(0,0,96,.25,pi-.35);g.col(GOLD);c.stroke();g.poly([(-96-38,34),(-96+38,34),(-96,-28)],GOLD);c.restore()
            txt(g,'RM',700,1030,56*k,CREAM)
    elif i==8: # Angah tak setuju
        g.glow(300,1400,520,LITE,.35);ground(g,1700,hx('160A26'));ayahrumah(g,300,1710,1.05,1,t);s=sm((t-27.5)/.45);sh=.03*sin(t*9)*(28<t<28.7)
        p=kertas(g,860+30*s+8*sin(t*2),1330,.62,'PINJAMAN',.08+.06*s,480,620,hx('6E7A98'));[g.rr(-180,-170+q*70,360-60*(q%2),22,8,hx('CBD3E0')) for q in range(6)];p.__exit__()
        org(g,560,1850,680,ANGAH,(((-15,-60),(-14,-44)),((17,-68),(28,-82))) if s>.4 else N2,None,1,sh)
        if s>.4:g.circ(560+.285*680,1850-.845*680,30*s,SKIN);[g.line([(560+.285*680+q*13,1850-.845*680),(560+.285*680+q*17,1850-.845*680-44)],12,SKIN) for q in(-1.4,-.5,.5,1.4)]
    elif i==9: # RM200 seorang setiap bulan
        halo(g,800,1500,t,.6);ground(g,1740,hx('0A3A3E'));umi(g,850,1830,600,(((-15,-62),(-27,-66)),((15,-60),(14,-44))));label(g,850,1885,'Umi',pop(t,31.6))
        for q,(co,s) in enumerate(((LONG,'Abang Long'),(ANGAH,'Angah'),(ACIK,'Acik'))):
            X=(155,342,535)[q];st=29.3 if q==1 else 31.0+q*.12;k=pop(t,st)
            if k>0:org(g,X,1830+(0,30,0)[q],560*min(k,1.04),co,HULUR);label(g,X,(1885,1915,1885)[q],s,k,sz=32)
        for q in range(3):
            X=(155,342,535)[q]
            for z in range(2):
                f=cl((t-32.45-q*.28-z*1.0)/.8)
                if 0<f<1:nota(g,X+150+(690-X-150)*sm(f),1490-300*sin(pi*f),.8,.3*sin(f*5))
                elif f<=0 and z==0 and t>31.4:nota(g,X+100,1480-6*sin(t*4+q),.55*pop(t,31.4+q*.1),-.1)
        k=pop(t,33.35)
        if k>0:
            with P(g,850,1060,.02*sin(t*3),k):g.rr(-150,-110,300,250,24,WHITE);g.rr(-150,-110,300,80,24,RED);g.rr(-150,-60,300,30,2,RED);txt(g,'BULAN',0,-54,46,WHITE);txt(g,str(1+int(cl((t-33.4)/1.2)*11)),0,96,130,INK)
    elif i==10: # kekal bebas daripada hutang
        g.circ(200,930,70,hx('FFF6DC'));hill(g,1480,22,hx('E59A45'),.4);ground(g,1650,hx('B9642C'));ayahrumah(g,540,1690,1.35,1,t);k=pop(t,35.9,.5)
        if k>0:
            c.save();c.new_path();c.arc(540,1690,455*k,pi,2*pi);c.close_path();g.col(CREAM,.22);c.fill_preserve();g.col(CREAM,.9);c.set_line_width(10);c.stroke();c.restore()
        for q in range(3):
            f=(t-36.3-q*.38)/.5
            if f>0:
                b=(-.72,.72,-.1)[q];tx,ty=540+460*sin(b),1690-460*cos(b);z=min(f,1);f2=max(0,f-1);X=tx+500*sin(b)*(1-z)+260*sin(b)*f2;Y=ty-520*cos(b)*(1-z)+(-200*f2+300*f2*f2);al=cl(1-f2/1.4)
                if al>0:
                    with A(g,al):
                        with P(g,X,Y-34,f2*b*2.2,1):g.rr(-130,-46,260,92,18,hx('4A1B2E'));txt(g,'HUTANG',0,18,52,hx('FFB3A8'))
    elif i==11: # tetap diteruskan
        lit=1-.62*sm((t-40.3)/.7);stars(g,t,.5,30,1300);ground(g,1700,hx('070B1C'));ayahrumah(g,540,1840,1.28,lit,t);rantai(g,540,1650,300,130,sm((t-40.35)/.8))
        p=kertas(g,540,1110,.86*back(u/.4),'PEMBIAYAAN SEMULA',-.03,700,520,hx('6E7A98'));[g.rr(-290,-110+q*62,580-110*(q%2),20,8,hx('CBD3E0')) for q in range(4)];p.__exit__();k=pop(t,40.2,.25);cap(g,560,1160,'DITERUSKAN',RED,k*(1+.6*max(0,1-(t-40.2)*7)) if k>0 else 0,-.12,68)
    elif i==12: # bahagian pusaka ditolak hutang
        g.glow(540,1200,560,LITE,.3);ground(g,1740,hx('0C1536'));v=sm((t-44.7)/.8);org(g,540,1860,560,ANGAH,(((-15,-64),(-24,-74)),((15,-64),(24,-74))))
        k=back(u/.45);txt(g,'Bahagian Angah',540,960,52,CREAM);x0=170;wf=740;cut=.42
        g.rr(x0,1010,wf*(1-cut),170,20,hx('58B58A'));txt(g,'RM',x0+wf*(1-cut)/2,1118,70,CREAM)
        with P(g,x0+wf*(1-cut/2)+40*v,1095+95*v,.16*v,1):g.rr(-wf*cut/2,-85,wf*cut,170,20,mix(hx('58B58A'),hx('E0A030'),v));txt(g,'hutang' if v>.4 else '',0,20,58,INK)
        if v>0:g.line([(x0+wf*(1-cut)+8,990),(x0+wf*(1-cut)+8,1200)],6,CREAM,v)
    elif i==13: # sepatutnya diserahkan kepada Umi
        g.glow(800,1450,480,LITE,.4);ground(g,1740,hx('531436'));org(g,210,1840,600,ANGAH,HULUR);umi(g,850,1840,580,(((-15,-62),(-27,-64)),((15,-62),(-6,-60))));label(g,210,1895,'Angah',1);label(g,850,1895,'Umi',1)
        n=16;v=sm((t-48.1)/2.4)
        for q in range(n):
            f=q/(n-1)
            if f<=v+.02:X=390+290*f;Y=1470-420*sin(pi*f);g.circ(X,Y,8,CREAM,.75)
        X=390+290*v;Y=1470-420*sin(pi*v);nota(g,X,Y,1.05,.1*sin(t*3),'RM')
    elif i==14: # rancangan tak menjadi
        ground(g,1760,hx('160A26'));v=sm((t-53.0)/.9);f=cl((t-53.3)/1.2);r=-.03+.5*f*f;s=1-.12*v
        for q in range(8):X=((t*620+q*190)%1500)-200;Y=900+q*105;g.line([(X,Y),(X+170,Y-8)],6,CREAM,.22*v)
        with P(g,540+330*f*f,1330-120*f+40*sin(f*5),r,s):
            p=kertas(g,0,0,1.1,'RANCANGAN',0,560,700,hx('8E6BB0'))
            with P(g,0,20,0,.72):ayahrumah(g,0,60,1,1-.8*v,t)
            for q in range(3):g.rr(-200,140+q*62,40,40,8,hx('D8C9AC'));g.rr(-140,150+q*62,300-50*q,20,8,hx('CBD3E0'))
            if v>0:g.line([(-250,-170),(-80,-40),(-120,60),(60,150),(20,260),(150,340)][:2+int(v*4)],9,mix(hx('8E6BB0'),INK,.3),v)
            p.__exit__()
        [g.line([(120+q*300+20*sin(t*3+q),1700-((t*160+q*90)%500)),(140+q*300,1716-((t*160+q*90)%500))],10,CREAM,.4*v) for q in range(4)]
    elif i==15: # terpaksa dijual
        bulan(g,860,930,60);stars(g,t,.6,40,1300);ground(g,1700,hx('070B1C'));lit=1-sm((t-55.6)/.6)*.97;ayahrumah(g,560,1700,1.6,lit,t);k=pop(t,55.35,.3)
        if k>0:
            with P(g,250,1860,.02*sin(t*3),min(k,1.08)):g.line([(0,0),(0,-330)],18,KAYU);g.rr(-170,-370,340,160,14,RED);txt(g,'DIJUAL',0,-262,82,CREAM)
    elif i==16: # Umi dan Alang
        g.glow(620,1350,560,hx('FFD98A'),.55);hill(g,1500,24,hx('A63F5A'),.5);ground(g,1700,hx('4A1B4E'));tolak(g,650,1830,720);label(g,310,1892,'Umi',pop(t,56.95),sz=42);label(g,650,1892,'Alang',pop(t,57.5),sz=42)
        [g.circ(150+q*150,1100+60*sin(q*2+t*.8),6+q%3*2,LITE,.5) for q in range(7)]
    elif i==17: # berpindah ke rumah sewa
        s=sm((t-61.0)/2.0);hill(g,1480,24,hx('232C57'),.5);ayahrumah(g,60-90*s,1640,.62,.03,t);ground(g,1636,hx('070B1C'));flat(g,860,1650,1.3);g.rr(690,1010,340,76,18,GOLD);txt(g,'RUMAH SEWA',860,1064,44,INK);g.rr(-90,1760,1260,150,2,hx('2B3566'));tolak(g,330+240*s,1850,540,t*2.6,t*6);kotak(g,110+200*s-60,1856,.7,'');kotak(g,100+200*s-60,1758,.55,'',hx('E9B48E'))
    elif i==18: # Abang Long bertanggungjawab
        g.glow(400,1350,560,LITE,.45);ground(g,1720,hx('0A3A3E'));k=sm((t-64.3)/.5);org(g,290,1840,700,LONG,(((-15,-62),(-4,-66)),((16,-66),(28,-70))) if k>.4 else N2);tolak(g,870,1850,540);label(g,290,1898,'Abang Long',pop(t,63.6),sz=42)
        if k>0:g.glow(262,1378,120,GOLD,.8*k);heart(g,262,1075-6*sin(t*4),54*pop(t,64.7),RED)
    elif i==19: # hargai Abang Long
        halo(g,540,1300,t,.8);ground(g,1720,hx('531436'));s=sm((t-66.4)/.7);org(g,350-90*(1-s),1840,680,ANGAH,(((-15,-60),(-14,-44)),((16,-72),(30,-73))));org(g,655+90*(1-s),1840,700,LONG,(((-15,-60),(-14,-44)),((15,-60),(14,-44))))
        g.line([(350-90*(1-s)+.09*680,1840-.73*680),(350-90*(1-s)+.27*680,1840-.755*680),(350-90*(1-s)+.40*680,1840-.745*680)],43,mix(CORAL,WHITE,.12)) if s>.9 else 0;g.circ(350+.41*680,1840-.745*680,25,SKIN) if s>.9 else 0
        label(g,340,1898,'Angah',1);label(g,665,1898,'Abang Long',1);heart(g,500,1080-8*sin(t*4),84*pop(t,67.2),RED);drift(g,t,500,1080,6,hx('FFD98A'),68,40) if t>68 else 0
        for q,(X,st) in enumerate(((140,68.2),(930,68.5))):
            k=pop(t,st)
            if k>0:
                with P(g,X,1210+8*sin(t*3+q),0,k):
                    g.circ(0,0,104,CREAM)
                    if q==0:kotak(g,0,56,.62)
                    else:ayahrumah(g,0,52,.32,1,t)
    elif i==20: # masih terfikir
        stars(g,t,.7,50,1500);g.rr(150,860,780,640,16,hx('3A4F96'));g.rr(174,884,732,592,6,hx('0F1A44'));stars(g,t,.8,40,1440);bulan(g,730,1040,80);g.line([(540,884),(540,1476)],14,hx('3A4F96'));g.line([(174,1180),(906,1180)],14,hx('3A4F96'));ground(g,1700,hx('070B1C'));sit(g,360,1820,820,ANGAH,NAVY,0)
        k=pop(t,71.6)
        if k>0:
            buih(g,690,1330,200*k,150*k,CREAM,((520,1440,26*k),(478,1484,15*k)))
            with P(g,690,1400,0,k):ayahrumah(g,0,0,.62,1,t)
    elif i==21: # sama-sama hulurkan RM200
        v=sm((t-74.0)/2.9);halo(g,540,1500,t,.5+.6*v);g.glow(540,1500,640,LITE,.3+.4*v);ground(g,1780,hx('0A3A3E'));balang(g,540,1800,1.45,.14+.86*v)
        for q,co in enumerate((LONG,ANGAH,ACIK)):
            s=sm((t-73.7-q*.2)/.6);X,Y=((130,1130),(540,930),(950,1130))[q]
            if s>0:
                if q==1:nota(g,X,Y+40*sin(t*3)*.3-300*(1-s),1.15,.03)
                else:
                    d=1 if q==0 else -1;tangan(g,X-d*500*(1-s)-d*30,Y+60,.62,d,co,.08*d);nota(g,X+d*130-d*500*(1-s),Y-6+6*sin(t*3+q),.95,-.08*d)
        for q in range(9):
            f=((t-74.1)*.9+q/9)%1
            if t>74.1+q*.1:X0=(260,540,820)[q%3];syiling(g,X0+(540-X0)*f,1190+130*f-110*sin(pi*f),24,1 if f<.93 else 0)
    elif i==22: # mungkin masih di rumah ayah
        g.circ(870,930,70,hx('FFF6DC'));hill(g,1470,22,hx('E59A45'),.4);tree(g,120,1610,1.25,t,hx('7DA24C'));ayahrumah(g,560,1640,1.6,sm((t-77.6)/.7),t);ground(g,1636,hx('B9642C'));tolak(g,640,1850,500)
        a=.5*sm((t-78.9)/.6)
        with A(g,a):org(g,190,1840,560,CREAM,PELUK);songkok(g,190,1840,560)
        for q in range(11):X=(q*113+30*sin(t+q))%1080;g.circ(X,1000+((q*197+t*-40)%800),6,CREAM,.6)
    elif i==23: # Umi
        g.glow(540,1330,640,LITE,.5);s=.3+.19*sm((t-81.4)/1.0);wajah(g,540,1350,1.45,s,0,t)
        for q in range(5):heart(g,140+q*200,960+50*abs(q-2)-7*sin(t*3+q),30*pop(t,82.0+q*.12),hx('FFD98A') if q%2 else CREAM,.85)
    elif i==24: # sama-sama jaga
        g.circ(540,1130,250+8*sin(t*2),hx('FFF1BE'),.22);g.glow(540,1300,640,LITE,.5);ground(g,1700,hx('0A3A3E'));s=sm((t-83.8)/.9)
        if t<85.6:
            for q,(co,X,n) in enumerate(((LONG,250,'Abang Long'),(ANGAH,540,'Angah'),(ACIK,830,'Acik'))):org(g,X+(q-1)*260*(1-s),1840,640,co,(((-15,-64),(-25,-66)),((15,-64),(25,-66))) if s>.8 else N2);label(g,X,1896,n,s,sz=36)
        else:
            w=back((t-85.6)/.4)
            with P(g,540,1860,0,.9+.1*w):
                c.translate(-540,-1860);keluarga(g,1850,600)
            heart(g,480,1130-8*sin(t*4),76*pop(t,86.3),RED)
    elif i==26: # pencen bulanan arwah Walid
        g.circ(900,930,70,hx('FFF6DC'));hill(g,1470,22,hx('E59A45'),.4);ayahrumah(g,540,1600,1.0,1,t);ground(g,1596,hx('B9642C'));g.glow(230,1500,360,CREAM,.8)
        with A(g,.8*sm(u/.4)):org(g,230,1830,600,CREAM,PELUK);songkok(g,230,1830,600)
        label(g,230,1885,'Walid',1,sz=42);umi(g,860,1836,580,(((-15,-62),(-27,-66)),((15,-60),(14,-44))));label(g,860,1885,'Umi',1,sz=42)
        for q in range(3):
            f=(t-33.2-q*.55)/1.0
            if 0<f<1:nota(g,410+270*sm(f),1420-260*sin(pi*f),.8,.2*sin(f*5),'RM')
        cap(g,540,1010,'PENCEN BULANAN',hx('2F8F5C'),pop(t,33.15),-.03,54)
    elif i==27: # cukup untuk belanja harian
        g.glow(540,1330,640,LITE,.4);v=sm((t-40.6)/1.5);ground(g,1780,hx('531436'));k1,k2=pop(t,39.75),pop(t,40.1)
        with P(g,270,1000,-.03,max(k1,.01)):g.rr(-190,-70,380,140,24,CREAM);txt(g,'Pencen',0,20,60,hx('2F8F5C'))
        txt(g,'+',540,1026,90*k2,CREAM);[nota(g,730+q*55,968+q*36,.95*pop(t,40.1+q*.12),-.06) for q in range(3)];balang(g,290,1790,1.25,.15+.85*v,'TABUNG')
        for q,(n,st) in enumerate((('Ubat',41.0),('Makan',41.45),('Bil',41.9))):
            Y=1300+q*190;g.rr(590,Y-76,400,152,28,CREAM);txt(g,n,730,Y+20,56,INK);tick(g,920,Y,1.0*pop(t,st))
    elif i==28: # hari ini menyewa
        bulan(g,170,930,54);stars(g,t,.6,40,1400);flat(g,720,1720,1.75);ground(g,1716,hx('070B1C'));g.glow(610,1500,260,LITE,.35);cap(g,720,1090,'SEWA',RED,pop(t,90.6),-.06,78);tolak(g,400,1850,560);g.rr(0,0,1,1,.4,INK,0)
    elif i==29: # terkilan di hati Angah
        g.circ(860,930,74,hx('FFF1BE'));cloud(g,330+12*sin(t),930,.45,CREAM,.35);hill(g,1480,26,hx('A63F5A'),.5);ayahrumah(g,730,1600,1.0,1-.45*sm((t-92.4)/1.6),t);ground(g,1596,hx('5A2350'));k=sm((t-92.9)/.5)
        org(g,270,1840,680,ANGAH,(((-15,-60),(-14,-44)),((13,-60),(2,-66))),None,1,.02*sin(t*1.5));g.glow(284,1392,150,hx('FFD98A'),.55*k*(1+.15*sin(t*5)));heart(g,284,1385,30*pop(t,93.3),RED);label(g,270,1895,'Angah',1,sz=42)
    else: # tanggungjawab bersama
        k=sm((t-88.0)/1.2);hill(g,1480,24,hx('A63F5A'),.5);g.glow(540,1300,720,LITE,.35+.35*k);ground(g,1690,hx('5A2350'));L=[(60,1240),(540,900),(1020,1240)]
        p_=lambda a,b,f:(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f);g.line([L[0],p_(L[0],L[1],k)],40,BMB);g.line([L[2],p_(L[2],L[1],k)],40,BMB)
        if k>.98:g.glow(540,1080,300,LITE,.9);g.line([(540,910),(540,1010)],6,INK);g.poly([(490,1050),(590,1050),(566,1004),(514,1004)],RED);g.circ(540,1054,18,CREAM)
        keluarga(g,1850,590)
def words(i,g,t):
    _,k,_,cards=S[i];co,em=PAL[k][2:];act=[q for q in cards if t>=q[0]-1e-6]
    if not act:return
    cd=act[-1]
    if len(act)>1 and t-cd[0]<.1:card(g,act[-2],t,co,em,1-(t-cd[0])/.1)
    card(g,cd,t,co,em,1)
def card(g,cd,t,co,em,al):
    c=g.c;L=cd[1];c.select_font_face(F,0,1);c.set_font_size(100);sp=27;sz=[]
    for l in L:w=sum(c.text_extents(q[1])[4] for q in l)+sp*(len(l)-1);sz.append(min(100*900/w,190 if any(q[2] for q in l) else 116))
    tot=sum(sz)*1.12;f=min(1,540/tot);y=205+max(0,(520-tot*f)/2)
    for l,s in zip(L,sz):
        s*=f;y+=s*.86;c.set_font_size(s);ws=[c.text_extents(q[1])[4] for q in l];x=540-(sum(ws)+sp*s/100*(len(l)-1))/2
        for (h,z,e),w in zip(l,ws):
            d=t-h+.06
            if d>0:
                q=back(d/.26);k=(.72+.28*q)*(1+.018*ENV[min(len(ENV)-1,int(t*FPS))]*e);dy=(1-eo(d/.22))*s*.3;a=al*cl(d*10)
                with P(g,x+w/2,y-s*.34+dy,0,k):
                    c.select_font_face(F,0,1);c.set_font_size(s)
                    if co!=INK:g.col(INK,.3*a);c.move_to(-w/2+s*.025,s*.34+s*.035);c.show_text(z)
                    g.col(em if e else co,a);c.move_to(-w/2,s*.34);c.show_text(z)
            x+=w+sp*s/100
        y+=s*.26
def lukis(i,g,t,u,e):
    q,A=SENI[i]
    if A is None:return q,g,t,u,e
    w=float(np.interp(t,*zip(*A)))+max(0,t-A[-1][0]);return q,g,w,w-A[0][1],e
def scene(g,i,t):
    c=g.c;e=ENV[min(len(ENV)-1,int(t*FPS))];u=t-S[i][0];c.set_source_surface(bg(i));c.paint();z=1.01+.004*u+.006*hit(t);c.save();c.translate(540,1300);c.scale(z,z);c.translate(-540,-1370);art(*lukis(i,g,t,u,e));c.restore();words(i,g,t)
def frame(c,t):
    g=G(c);i=max(q for q in range(N) if t>=S[q][0]-1e-6);u=t-S[i][0];m=S[i][2];T=.27
    if i and u<T and m!='cut':
        f=sm((u+.02)/T);ex=S[i][0]-.001
        if m=='iris':scene(g,i-1,ex);c.save();c.new_path();c.arc(540,1250,1500*f,0,2*pi);c.clip();scene(g,i,t);c.restore()
        else:
            X,Y={'left':(-W,0),'up':(0,-H),'down':(0,H)}[m]
            for j,tt,q in((i-1,ex,f),(i,t,f-1)):c.save();c.translate(X*q,Y*q);c.rectangle(0,0,W,H);c.clip();scene(g,j,tt);c.restore()
    else:scene(g,i,t)
if __name__=='__main__':
    s=C.ImageSurface(C.FORMAT_RGB24,W,H);c=C.Context(s)
    if sys.argv[1]=='sheet':
        os.makedirs('st',exist_ok=True)
        for t in map(float,sys.argv[2:] or [k[1][-1][-1][0]+.35 for b in S for k in b[3]]):frame(c,t);s.write_to_png(f'st/{t:05.2f}.png')
    else:
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr0','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-threads','1','tmp_'+out],stdin=subprocess.PIPE)
        for n in range(a,b):frame(c,n/FPS);s.flush();f.stdin.write(bytes(s.get_data()))
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+out,out)
