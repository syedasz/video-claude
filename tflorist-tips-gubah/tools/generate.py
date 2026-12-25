"""SUMBER SEBENAR video: masa, teks dan motion -> index.html (HyperFrames).
    python3 tools/generate.py"""
import json, random
OFF = 0.25            # VO bermula pada saat ini
TOTAL = 53.6
# mula/tamat setiap frasa dalam assets/vo_raw.mp3 (dari vo_chunks.py)
SEG = [(0,2.27),(2.57,4.15),(4.49,5.42),(5.68,6.39),(6.71,8.86),(9.24,11.68),(11.98,14.48),(14.93,15.81),(16.04,17.37),
       (17.72,19.57),(19.93,21.51),(21.93,23.25),(23.59,24.74),(25,26.93),(27.27,28.22),(28.5,29.25),(29.6,30.8),(31.16,33.59),
       (33.98,35.27),(35.48,37.43),(37.77,38.62),(38.94,39.67),(40.06,41.81),(42.08,45.16),(45.52,46.32),(46.68,51.72)]
P = [round(a + OFF, 2) for a, _ in SEG]
Q = [round(b + OFF, 2) for _, b in SEG]
H, J = [], []
r = lambda x: round(x, 3)
def js(s): J.append(s)

def show(sel, a, b, inn, out, d=.55, ease="back.out(1.4)", od=.35):
    """Muncul pada a, hilang pada b."""
    js(f'gsap.set("{sel}",{{autoAlpha:0}});tl.set("{sel}",{{autoAlpha:1}},{r(a)});')
    js(f'tl.fromTo("{sel}",{inn},{{x:0,y:0,scale:1,rotation:0,rotationY:0,opacity:1,duration:{d},ease:"{ease}",immediateRender:false}},{r(a)});')
    if b < TOTAL:
        js(f'tl.to("{sel}",{{{out},opacity:0,duration:{od},ease:"power2.in"}},{r(b-od)});tl.set("{sel}",{{autoAlpha:0}},{r(b)});')

n = [0]
def text(html, a, b, end):
    """Kapsyen: setiap perkataan muncul ikut suara. *kata* = ditekankan."""
    n[0] += 1; i = n[0]
    ws = html.split(); tot = sum(len(w) + 2 for w in ws); t = a; sp = []
    for w in ws:
        k = w.strip("*.,!") if w.startswith("*") else None
        sp.append(f'<span class="w{" k" if k else ""}" data-t="{r(t)}">{w.replace("*","").replace("_"," ")}</span>')
        t += (end - a) * .92 * (len(w) + 2) / tot
    H.append(f'<div class="cap" id="cap{i}"><div>{" ".join(sp)}</div></div>')
    js(f'gsap.set("#cap{i}",{{autoAlpha:0}});tl.set("#cap{i}",{{autoAlpha:1}},{r(a-.05)});tl.to("#cap{i}",{{autoAlpha:0,y:-16,duration:.2}},{r(b-.2)});')
    js(f'document.querySelectorAll("#cap{i} .w").forEach(e=>tl.fromTo(e,{{y:26,opacity:0,scale:.86}},{{y:0,opacity:1,scale:1,duration:.28,ease:"back.out(2)"}},Math.max(0,+e.dataset.t-.06)));')

def card(cid, img, a, b, extra="", cls="", side=1, org="50% 55%", z=(1.02, 1.12), pos=""):
    H.append(f'<div class="card {cls}" id="{cid}" style="{pos}"><div class="im"><img src="assets/img/{img}.jpg" style="transform-origin:{org}"></div>{extra}</div>')
    show(f"#{cid}", a, b, f'{{x:{side*260},rotationY:{side*-28},rotation:{side*3},scale:.86,opacity:0}}', f'x:{-side*200},rotation:{-side*3},scale:.92', .6, "back.out(1.25)")
    js(f'tl.fromTo("#{cid} .im img",{{scale:{z[0]}}},{{scale:{z[1]},duration:{r(b-a)},ease:"none"}},{r(a)});')

SPRIG = '<svg class="sprig" viewBox="0 0 90 44"><path d="M4 22H88"/><path d="M70 22C60 4 44 4 36 6 40 18 54 24 70 22ZM70 22C60 40 44 40 36 38 40 26 54 20 70 22ZM40 22C32 8 18 8 10 10 14 20 26 24 40 22ZM40 22C32 36 18 36 10 34 14 24 26 20 40 22Z"/></svg>'
def head(k, step, title, a, b, tt):
    H.append(f'<div class="head" id="h{k}"><div class="step">{SPRIG}<span>{step}</span>{SPRIG.replace("sprig","sprig flip")}</div>'
             f'<div class="rib"><svg viewBox="0 0 700 150" preserveAspectRatio="none"><path d="M14 20C120 6 300 14 470 9 560 5 640 12 690 14 676 40 700 60 684 84 700 108 672 124 688 138 520 146 330 134 180 143 110 146 50 140 10 136 30 112 2 92 20 70 0 52 30 38 14 20Z"/></svg><b>{title}</b></div></div>')
    js(f'gsap.set("#h{k}",{{autoAlpha:0}});tl.set("#h{k}",{{autoAlpha:1}},{r(a)});'
       f'tl.fromTo("#h{k} .step span",{{y:60,opacity:0}},{{y:0,opacity:1,duration:.45,ease:"back.out(1.7)"}},{r(a)});'
       f'tl.fromTo("#h{k} .sprig",{{opacity:0,scale:.2}},{{opacity:1,scale:1,duration:.5,ease:"back.out(2)"}},{r(a+.2)});'
       f'tl.fromTo("#h{k} .rib svg",{{scaleX:0}},{{scaleX:1,duration:.45,ease:"power3.out"}},{r(tt-.12)});'
       f'tl.fromTo("#h{k} .rib b",{{opacity:0,scale:.5}},{{opacity:1,scale:1,duration:.45,ease:"back.out(2.2)"}},{r(tt+.05)});'
       f'tl.to("#h{k}",{{autoAlpha:0,y:-50,duration:.3,ease:"power2.in"}},{r(b-.3)});')

def tag(tid, html, pos, a, cls=""):
    H_ = f'<div class="tag {cls}" id="{tid}" style="{pos}">{html}</div>'
    js(f'tl.fromTo("#{tid}",{{scale:0,opacity:0}},{{scale:1,opacity:1,duration:.4,ease:"back.out(2.4)"}},{r(a)});')
    return H_
OK = '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#4c7a34"/><path d="M17 31l9 9 18-19" class="st"/></svg>'
NO = '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#c8282b"/><path d="M20 20l20 20M40 20L20 40" class="st"/></svg>'

# ---------- 0 hook ----------
E0 = P[2] - .08
H.append(f'''<div id="hook"><div class="arch"><img src="assets/img/jambangan.jpg"></div>
<div class="ht"><span class="hs">Tips</span><span class="hb">GUBAH</span><span class="hb pk">BUNGA</span></div>
<div class="hchip">4 langkah mudah</div></div>''')
js(f'tl.fromTo("#hook .arch",{{y:60,scale:.94}},{{y:0,scale:1,duration:1,ease:"power3.out"}},0);tl.fromTo("#hook .arch img",{{scale:1.22}},{{scale:1.02,duration:{r(E0)},ease:"power1.out"}},0);')
js('gsap.utils.toArray("#hook .ht span").forEach((e,i)=>tl.fromTo(e,{y:50,scale:.9,rotation:i%2?2:-3},{y:0,scale:1,rotation:0,duration:.6,ease:"back.out(2)"},i*.09));')
js(f'tl.fromTo("#hook .hchip",{{scale:0}},{{scale:1,duration:.5,ease:"back.out(2.2)"}},{P[1]});tl.to("#hook .hchip",{{scale:1.07,duration:.25,yoyo:true,repeat:3}},{P[1]+.6});')
js(f'tl.to("#hook",{{scale:1.08,opacity:0,duration:.32,ease:"power2.in"}},{r(E0-.32)});tl.set("#hook",{{autoAlpha:0}},{r(E0)});')
text("Nak gubah bunga cantik *macam_florist?*", P[0], P[1]-.05, Q[0])
text("Ikut *empat_langkah* mudah ni!", P[1], E0, Q[1])

# ---------- 1 persediaan ----------
e = P[7] - .08
head(1, "LANGKAH PERTAMA", "Persediaan", P[2], e, P[3])
card("a1", "gunting", P[2]+.25, P[5]-.08, '<svg class="gl" viewBox="0 0 100 100"><path d="M50 0C53 38 62 47 100 50 62 53 53 62 50 100 47 62 38 53 0 50 38 47 47 38 50 0Z"/></svg>', org="60% 75%", z=(1.0,1.16))
js(f'tl.fromTo("#a1 .gl",{{scale:0,rotation:0,opacity:1}},{{scale:1,rotation:90,duration:.4,ease:"power2.out",yoyo:true,repeat:3}},{P[4]+1.0});')
card("a2", "serong", P[5]-.08, P[6]-.08, '<svg class="ov" viewBox="0 0 900 705"><path id="cut" d="M400 492L850 668" pathLength="1"/></svg>' + tag("deg", "45°", "right:54px;top:60px", P[5]+1.15, "big"), side=-1, org="60% 60%", z=(1.0,1.0))
js(f'tl.fromTo("#cut",{{attr:{{"stroke-dashoffset":1}}}},{{attr:{{"stroke-dashoffset":0}},duration:.7,ease:"power2.inOut"}},{P[5]+.55});')
card("a3", "daun", P[6]-.08, e, f'<div class="im"><div class="water"><svg viewBox="0 0 1800 260" preserveAspectRatio="none"><path d="M0 24Q112 0 225 24T450 24T675 24T900 24T1125 24T1350 24T1575 24T1800 24V260H0Z"/></svg></div></div>' + tag("wl", "Paras air", "left:40px;bottom:232px", P[6]+1.45, "sm"), org="50% 60%", z=(1.02,1.1))
js(f'tl.fromTo("#a3 .water",{{y:270}},{{y:0,duration:1.1,ease:"power2.out"}},{P[6]+.75});tl.fromTo("#a3 .water svg",{{x:0}},{{x:-450,duration:3.2,ease:"none"}},{P[6]});')
text("Guna gunting atau pisau *yang_tajam*", P[4], P[5]-.08, Q[4])
text("Potong batang *serong_45_darjah*", P[5], P[6]-.08, Q[5])
text("*Buang_daun* yang akan terendam dalam air", P[6], e, Q[6])

# ---------- 2 bekas & susunan ----------
s, e = e, P[14] - .08
head(2, "LANGKAH KEDUA", "Bekas &amp; Susunan", s, e, P[8])
m = P[11] - .08
card("b1", "pasu-rendah", P[7]+.25, m, tag("bt1", "Rendah", "left:50%;margin-left:-105px;top:34px;width:210px", P[9]), "half l", -1, "50% 90%")
card("b2", "pasu-tinggi", P[7]+.4, m, tag("bt2", "Tinggi", "left:50%;margin-left:-105px;top:34px;width:210px", P[10]), "half rr", 1, "50% 90%")
js(f'tl.to("#b1",{{scale:1.06,duration:.3}},{P[9]});tl.to("#b2",{{opacity:.45,duration:.3}},{P[9]});tl.to("#b1",{{scale:1,opacity:.45,duration:.3}},{P[10]});tl.to("#b2",{{scale:1.06,opacity:1,duration:.3}},{P[10]});')
H.append('<div class="card" id="c0"><div class="im"><img id="ci1" src="assets/img/susun1.jpg"><img id="ci2" src="assets/img/susun2.jpg"><img id="ci3" src="assets/img/susun3.jpg"></div>'
         '<div class="stp"><i id="p1">1</i><i id="p2">2</i><i id="p3">3</i></div></div>')
show("#c0", m, e, '{y:200,scale:.86,opacity:0}', 'x:-200,rotation:-3', .5)
js(f'tl.fromTo("#ci1",{{scale:.94}},{{scale:1.03,duration:.9,ease:"back.out(1.5)"}},{m});')
for k, pp in ((2, 12), (3, 13)):
    js(f'tl.fromTo("#ci{k}",{{clipPath:"circle(0% at 50% 62%)",scale:.95}},{{clipPath:"circle(85% at 50% 62%)",scale:1.03,duration:.75,ease:"power2.out"}},{P[pp]});')
for k, pp in ((1, 11), (2, 12), (3, 13)):
    js(f'tl.to("#p{k}",{{backgroundColor:"#3b4a22",color:"#fff",scale:1.18,duration:.3,ease:"power2.out"}},{P[pp]});')
text("*Pasu_rendah* untuk gubahan lebar", P[9], P[10]-.05, Q[9])
text("*Pasu_tinggi* untuk gaya tegak", P[10], m, Q[10])
text("Mula dengan *daun_besar*", P[11], P[12]-.05, Q[11])
text("Tambah *bunga_fokus*", P[12], P[13]-.05, Q[12])
text("Akhiri dengan *bunga_pengisi*", P[13], e, Q[13])

# ---------- 3 reka bentuk ----------
s, e = e, P[20] - .08
head(3, "LANGKAH KETIGA", "Reka Bentuk", s, e, P[15])
m = P[18] - .08
for k, (num, at) in enumerate(((3, P[17]), (5, P[17]+.62), (7, P[17]+1.3))):
    card(f"d{k}", f"g{num}", P[14]+.25+k*.13, m, tag(f"n{k}", str(num), "left:50%;margin-left:-55px;top:-55px", at, "num"), f"third t{k}", 1, "50% 100%", (1.0,1.06))
    js(f'tl.to("#d{k}",{{y:-26,scale:1.06,duration:.25,yoyo:true,repeat:1,ease:"power2.out"}},{r(at)});')
m2 = P[19] - .08
lv = lambda i, y, w, t, a: (f'<div class="lv" id="lv{i}" style="top:{y}px"><b>{t}</b><u style="width:{w}px"></u></div>')
card("f1", "tinggi", m, m2, lv(1,70,330,"Tinggi",0)+lv(2,275,190,"Sederhana",0)+lv(3,480,130,"Rendah",0), side=-1, org="70% 100%", z=(1.0,1.05))
for i in (1, 2, 3):
    js(f'tl.fromTo("#lv{i} b",{{scale:0}},{{scale:1,duration:.3,ease:"back.out(2)"}},{r(P[18]+.08+i*.2)});tl.fromTo("#lv{i} u",{{scaleX:0}},{{scaleX:1,duration:.3}},{r(P[18]+.2+i*.2)});')
sw = lambda cs: '<div class="sw">' + "".join(f'<i style="background:{c}"></i>' for c in cs) + '</div>'
card("g1", "seimbang", m2, e, sw(["#d98d88","#fff","#47552a"])+tag("ok", OK, "right:-26px;top:-26px", P[19]+.7, "ic"), "wide w1", -1, "50% 90%", (1.0,1.05))
card("g2", "campur", m2+.15, e, sw(["#e9602c","#d9372b","#efbf3a","#6d4596","#2f5a92","#e8627c"])+tag("no", NO, "right:-26px;top:-26px", P[19]+1.1, "ic"), "wide w2", 1, "50% 90%", (1.0,1.05))
js(f'tl.fromTo(".sw i",{{scale:0}},{{scale:1,duration:.3,stagger:.05,ease:"back.out(2.5)"}},{P[19]+.4});tl.to("#g2 .im",{{opacity:.55,duration:.3}},{P[19]+1.1});')
text("Guna *nombor_ganjil*", P[16], P[17]-.05, Q[16])
text("*Tiga,* *lima,* atau *tujuh* tangkai", P[17], m, Q[17])
text("*Pelbagaikan* ketinggian", P[18], m2, Q[18])
text("Pilih *satu_warna* dominan", P[19], e, Q[19])

# ---------- 4 penjagaan ----------
s, e = e, P[24] - .08
head(4, "LANGKAH AKHIR", "Penjagaan", s, e, P[21])
m = P[23] - .08
bub = "".join(f'<i class="bub" style="left:{x}px;width:{w}px;height:{w}px"></i>' for x, w in ((235,18),(280,12),(310,22),(345,14),(385,18),(262,10),(330,11)))
ref = '<svg viewBox="0 0 100 100"><path d="M82 50A32 32 0 1 1 70 25" class="rf"/><path d="M58 24L80 30 84 8Z" fill="#fff"/></svg>'
card("k1", "jambangan", P[20]+.2, m, bub + tag("day", f'<span id="rf">{ref}</span><b>2 hari</b>', "right:40px;bottom:50px", P[22]+.75, "day"), "tall", 1, "50% 70%", (1.0,1.06))
js(f'gsap.utils.toArray(".bub").forEach((e,i)=>tl.fromTo(e,{{y:0,opacity:0}},{{keyframes:[{{opacity:.95,y:-30,duration:.25}},{{y:-120,duration:.7,ease:"none"}},{{opacity:0,y:-140,duration:.15}}]}},{P[22]}+i*.17));')
js(f'tl.fromTo("#rf",{{rotation:-200}},{{rotation:160,duration:1.3,ease:"power2.out"}},{P[22]+.75});')
rays = '<svg class="sun" viewBox="-100 -100 200 200"><circle r="38"/>' + "".join(f'<rect x="-6" y="-88" width="12" height="32" rx="6" transform="rotate({a})"/>' for a in range(0,360,45)) + '</svg>'
gas = "".join(f'<i class="gas" style="left:{x}px;top:{y}px"></i>' for x, y in ((190,430),(260,470),(320,410),(230,380)))
card("l1", "cahaya", m, e, rays + tag("x1", NO, "right:-24px;top:-28px", P[23]+1.5, "ic"), "half l", -1, "50% 60%", (1.02,1.08))
card("l2", "buah", m+.15, e, gas + tag("x2", NO, "right:-24px;top:-28px", P[23]+2.4, "ic"), "half rr", 1, "50% 70%", (1.02,1.08))
js(f'tl.fromTo(".sun",{{scale:0,rotation:0}},{{scale:1,duration:.4,ease:"back.out(2)"}},{P[23]+.7});tl.to(".sun",{{rotation:120,duration:3,ease:"none"}},{P[23]+.7});')
js(f'gsap.utils.toArray(".gas").forEach((e,i)=>tl.fromTo(e,{{x:0,y:20,scale:.4,opacity:0}},{{keyframes:[{{opacity:.75,scale:1,duration:.35}},{{x:-60,y:-90,scale:1.5,opacity:0,duration:.9}}]}},{P[23]+1.75}+i*.2));')
text("Tukar air *setiap_2_hari*", P[22], m, Q[22])
text("Jauhkan *cahaya_matahari* &amp; *buah-buahan*", P[23], e, Q[23])

# ---------- 5 penutup ----------
s = e
bt = lambda i, ic, t: f'<div class="btn" id="bt{i}">{ic}<span>{t}</span></div>'
I1 = '<svg viewBox="0 0 40 40"><path d="M10 5h20v30L20 27 10 35Z" fill="#fff"/></svg>'
I2 = '<svg viewBox="0 0 40 40"><path d="M20 7v26M7 20h26" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'
H.append(f'<div id="out"><div class="logo"><img src="assets/img/logo.jpg"></div><div class="senang">Senang, kan?</div>{bt(1,I1,"Simpan video ni")}{bt(2,I2,"Follow TFLORIST")}<div class="more">Lebih banyak tip gubahan bunga</div></div>')
js(f'gsap.set("#out",{{autoAlpha:0}});tl.set("#out",{{autoAlpha:1}},{r(s)});'
   f'tl.fromTo("#out .logo",{{scale:.4,rotation:-50,opacity:0}},{{scale:1,rotation:0,opacity:1,duration:.9,ease:"back.out(1.4)"}},{r(s)});'
   f'tl.fromTo("#out .senang",{{y:40,opacity:0}},{{y:0,opacity:1,duration:.45,ease:"back.out(2)"}},{P[24]+.1});'
   f'tl.fromTo("#bt1",{{scale:0}},{{scale:1,duration:.45,ease:"back.out(2)"}},{P[25]});tl.fromTo("#bt2",{{scale:0}},{{scale:1,duration:.45,ease:"back.out(2)"}},{P[25]+1.45});'
   f'tl.fromTo("#out .more",{{y:20,opacity:0}},{{y:0,opacity:1,duration:.4}},{P[25]+3.0});'
   f'tl.to("#bt2",{{scale:1.06,duration:.35,yoyo:true,repeat:7,ease:"sine.inOut"}},{P[25]+3.2});tl.to("#out .logo",{{rotation:4,duration:5,ease:"sine.inOut"}},{r(s+.95)});')

# ---------- lapisan sepanjang video ----------
for c, a in (("tl", 2.2), ("tr", -1.8), ("bl", -2), ("br", 1.8)):
    k = 0; t = 0
    while t < TOTAL:
        d = min(3.4, TOTAL - t); js(f'tl.fromTo("#{c}",{{rotation:{-a if k%2 else a}}},{{rotation:{a if k%2 else -a},duration:{r(d)},ease:"sine.inOut",immediateRender:{"true" if k==0 else "false"}}},{r(t)});'); t += 3.4; k += 1
random.seed(7); pet = []
def petal(t, x, dur, sz, col, dx, rot):
    i = len(pet); pet.append(f'<svg class="petal" id="pt{i}" style="left:{x}px;width:{sz}px" viewBox="0 0 40 50"><path d="M20 2C34 12 40 30 20 48 0 30 6 12 20 2Z" fill="{col}"/><path d="M20 8Q22 28 20 44" stroke="#fff" stroke-opacity=".5" fill="none" stroke-width="1.5"/></svg>')
    js(f'tl.fromTo("#pt{i}",{{y:-90,rotation:{rot}}},{{y:2010,rotation:{rot+random.choice((-1,1))*random.randint(200,460)},duration:{r(dur)},ease:"none"}},{r(t)});tl.fromTo("#pt{i}",{{x:0}},{{x:{dx},duration:{r(dur/4)},yoyo:true,repeat:3,ease:"sine.inOut"}},{r(t)});')
C = ["#efb7bb", "#e9a0a8", "#f6d3d2", "#e6b3a6"]
t = 0
while t < TOTAL - 5:
    petal(t, random.choice((random.randint(0,150), random.randint(900,1040), random.randint(100,980))), random.uniform(5.5,8), random.randint(24,40), random.choice(C), random.randint(-90,90), random.randint(0,180)); t += 1.15
CUTS = [P[2]-.08, P[7]-.08, P[14]-.08, P[20]-.08, P[24]-.08]
for c in CUTS:
    for _ in range(9): petal(c-.55+random.random()*.35, random.randint(20,1020), random.uniform(1.5,2.3), random.randint(40,76), random.choice(C), random.randint(-120,120), random.randint(0,180))
dots = '<div id="dots">' + "".join(f'<i><u id="dt{k}"></u></i>' for k in range(4)) + '</div>'
for k in range(4): js(f'tl.fromTo("#dt{k}",{{scaleX:0}},{{scaleX:1,duration:{r(CUTS[k+1]-CUTS[k])},ease:"none"}},{r(CUTS[k])});')
js(f'gsap.set("#dots",{{autoAlpha:0}});tl.to("#dots",{{autoAlpha:1,duration:.3}},{r(CUTS[0])});tl.to("#dots",{{autoAlpha:0,duration:.3}},{r(CUTS[4])});')

CSS = """
@font-face{font-family:BSC;font-weight:600;src:url(assets/fonts/barlow-semi-condensed-latin-600-normal.woff2)}
@font-face{font-family:BSC;font-weight:800;src:url(assets/fonts/barlow-semi-condensed-latin-800-normal.woff2)}
@font-face{font-family:Yt;src:url(assets/fonts/yellowtail-latin-400-normal.woff2)}
html,body{margin:0;background:#efe8e3}*{box-sizing:border-box}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;background:linear-gradient(160deg,#f2ece8,#efe8e3 50%,#eee4df);font-family:BSC;color:#2c3a17}
#root>*{position:absolute}
.cn{width:auto}#tl{left:-14px;top:-14px;width:335px;transform-origin:0 0}#tr{right:-14px;top:-14px;width:325px;transform-origin:100% 0}
#bl{left:-14px;bottom:-14px;width:440px;transform-origin:0 100%}#br{right:-14px;bottom:-14px;width:380px;transform-origin:100% 100%}
.petal{top:0;opacity:.85}
.head{left:0;top:215px;width:1080px;text-align:center}
.step{display:flex;justify-content:center;align-items:center;gap:18px;font-weight:800;font-size:72px;line-height:1;white-space:nowrap}.step span{display:inline-block}
.sprig{width:72px;fill:none;stroke:#5c7040;stroke-width:2.6;transform-origin:100% 50%}.flip{scale:-1 1;transform-origin:50% 50%}
.rib{position:relative;width:700px;height:140px;margin:14px auto 0}.rib svg{position:absolute;inset:0;width:100%;height:100%;fill:#c98683;transform-origin:0 50%}
.rib b{position:relative;display:block;line-height:134px;font-weight:800;font-size:82px;color:#fff;white-space:nowrap}
.card{left:90px;top:545px;width:900px;height:705px;border-radius:44px;border:10px solid #fff;background:#fff;box-shadow:0 24px 50px rgba(80,55,40,.22);transform-origin:50% 60%}
.im{position:absolute;inset:0;border-radius:34px;overflow:hidden}.im img{width:100%;height:100%;object-fit:cover;display:block}
.half{width:470px;height:660px}.l{left:55px}.rr{left:555px}
.third{width:322px;height:620px;top:610px}.t0{left:37px}.t1{left:379px}.t2{left:721px}
.wide{left:210px;width:660px;height:395px}.w1{top:510px}.w2{top:925px}.w1 img,.w2 img{object-position:50% 40%}
.tall{left:190px;width:700px}
#c0 img{position:absolute;inset:0}
.cap{left:70px;top:1300px;width:940px;height:200px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:600;font-size:70px;line-height:1.16;text-wrap:balance}
.cap .w{display:inline-block}.cap .k{font-weight:800;color:#b45f62}
#dots{left:290px;top:1532px;width:500px;display:flex;gap:16px}#dots i{flex:1;height:12px;border-radius:9px;background:#dccfc6;overflow:hidden}#dots u{display:block;height:100%;background:#5c7040;transform-origin:0 0}
.tag{position:absolute;background:#3b4a22;color:#fff;font-weight:800;font-size:54px;line-height:1;padding:14px 26px 18px;border-radius:40px;text-align:center;box-shadow:0 8px 20px rgba(40,40,20,.25)}
.big{font-size:120px;background:#c98683;border-radius:50px;padding:14px 34px 24px 44px}.sm{font-size:44px;background:#5f93a8}
.num{width:110px;height:110px;border-radius:50%;background:#c98683;font-size:76px;padding:12px 0 0;border:6px solid #fff}
.ic{background:none;padding:0;box-shadow:none;width:112px;height:112px}.ic svg{width:100%;display:block}.st{fill:none;stroke:#fff;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.gl{position:absolute;width:150px;left:560px;top:520px;fill:#fff;filter:drop-shadow(0 0 14px #fff)}
#cut{stroke-dasharray:1}.ov{position:absolute;inset:0;width:100%;height:100%;overflow:visible}#cut{stroke:#c0474c;stroke-width:10;fill:none;stroke-linecap:round}
.water{position:absolute;border-radius:0 0 34px 34px;overflow:hidden;left:0;bottom:0;width:880px;height:260px}.water svg{position:absolute;left:0;width:1760px;height:260px;fill:#7fb6cc;opacity:.55}

.stp{position:absolute;left:0;right:0;bottom:-48px;display:flex;justify-content:center;gap:34px}.stp i{width:86px;height:86px;border-radius:50%;background:#fff;color:#3b4a22;font:800 54px/80px BSC;text-align:center;box-shadow:0 6px 16px rgba(60,50,30,.3)}
.lv{position:absolute;left:26px;display:flex;align-items:center}.lv b{background:#c98683;color:#fff;font-weight:800;font-size:46px;line-height:1;padding:10px 24px 15px;border-radius:30px}.lv u{height:0;border-top:5px dashed #7d4d4b;transform-origin:0 0}
.sw{position:absolute;left:0;right:0;bottom:-18px;display:flex;justify-content:center;gap:10px}.sw i{width:62px;height:62px;border-radius:50%;border:5px solid #fff;box-shadow:0 4px 10px rgba(60,50,30,.3)}
.bub{position:absolute;bottom:60px;border-radius:50%;border:3px solid #fff;background:rgba(255,255,255,.4)}
.day{display:flex;flex-direction:column;align-items:center;background:#5f93a8;border-radius:40px;padding:18px 24px 20px}.day span{width:110px;height:110px;display:block}.rf{fill:none;stroke:#fff;stroke-width:11;stroke-linecap:round}
.sun{position:absolute;width:210px;left:14px;top:14px;fill:#f2b632;filter:drop-shadow(0 0 16px #ffe9a8)}
.gas{position:absolute;width:76px;height:76px;border-radius:50%;background:radial-gradient(#a8bf6a,rgba(168,191,106,.15))}
#hook{left:0;top:0;width:1080px;height:1920px}.arch{position:absolute;left:215px;top:640px;width:650px;height:640px;border-radius:325px 325px 40px 40px;overflow:hidden;border:12px solid #fff;box-shadow:0 26px 60px rgba(80,55,40,.28)}.arch img{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.ht{position:absolute;top:135px;width:1080px;text-align:center;line-height:.92}.ht span{display:block}.hs{font-family:Yt;font-size:140px;color:#c27a78;line-height:.9}.hb{font-weight:800;font-size:196px;line-height:.84;letter-spacing:-2px}.pk{color:#b45f62}
.hchip{position:absolute;left:290px;top:1200px;width:500px;text-align:center;background:#c98683;color:#fff;font-weight:800;font-size:64px;line-height:1;padding:20px 0 28px;border-radius:60px;border:8px solid #fff}
#out{left:0;top:0;width:1080px;height:1920px;text-align:center}.logo{width:620px;height:620px;margin:215px auto 0;border-radius:50%;overflow:hidden;border:12px solid #fff;box-shadow:0 24px 60px rgba(80,55,40,.2);background:#fdf8f6}.logo img{width:100%;height:100%;object-fit:cover}
.senang{font-family:Yt;font-size:140px;color:#b96f6e;line-height:1.25;margin-top:24px}
.btn{width:720px;margin:26px auto 0;display:flex;align-items:center;justify-content:center;gap:22px;background:#3b4a22;color:#fff;font-weight:800;font-size:68px;line-height:1;padding:26px 0 32px;border-radius:70px;box-shadow:0 14px 30px rgba(50,60,20,.28)}.btn svg{width:62px}#bt2{background:#c98683}
.more{font-weight:600;font-size:50px;margin-top:34px}
"""
aud = f'''<audio id="vo" data-start="{OFF}" data-duration="51.7" data-media-start="0" data-track-index="1" data-volume="1" src="assets/vo.mp3"></audio>
<audio id="mus" data-start="0" data-duration="{TOTAL}" data-media-start="0" data-track-index="2" data-volume="1" src="assets/music-sfx.mp3"></audio>'''
nl = "\n"
open("index.html", "w").write(f'''<!doctype html>
<!-- DIJANA oleh tools/generate.py. Ubah di sana, jangan di sini. -->
<html lang="ms"><head><meta charset="utf-8"><title>Tips Gubah Bunga TFlorist</title><style>{CSS}</style></head><body>
<div id="root" data-composition-id="tflorist" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
{aud}
<img class="cn" id="tl" src="assets/img/tl.png"><img class="cn" id="tr" src="assets/img/tr.png"><img class="cn" id="bl" src="assets/img/bl.png"><img class="cn" id="br" src="assets/img/br.png">
{nl.join(H)}
{dots}
{nl.join(pet)}
</div>
<script src="assets/gsap.min.js"></script><script>
gsap.defaults({{transformPerspective:1400}});
const tl=gsap.timeline({{paused:true}});
{nl.join(J)}
tl.set({{}},{{}},{TOTAL});
window.__timelines=window.__timelines||{{}};window.__timelines["tflorist"]=tl;
</script></body></html>''')
json.dump({"P": P, "Q": Q, "CUTS": CUTS, "TOTAL": TOTAL, "OFF": OFF}, open("tools/cues.json", "w"))
print("index.html", TOTAL)
