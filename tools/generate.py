"""Generate the HyperFrames composition (index.html) for the Livelah cat ad edit.

Single source of truth for the edit:
  * SEGMENTS  - which parts of assets/source.mp4 are kept, and in what order
  * overlays  - motion graphics (HTML + GSAP tweens)
  * SFX       - sound effect hits

Times inside the story are written in SOURCE seconds and converted with o(),
so if you change a cut point everything after it moves with it.

Run:  python3 tools/generate.py      -> writes index.html and edit/edl.json
"""
import json
import os

ROOT = os.path.join(os.path.dirname(__file__), "..")
COMP_ID = "livelah-edit"
W, H = 1080, 1920

# ---------------------------------------------------------------------------
# 1. Edit decision list (source in, source out)
# ---------------------------------------------------------------------------
SEGMENTS = [
    # id,    src_in, src_out, note
    ("hook", 12.68, 14.55, "COLD OPEN: 'dompet aku dah nazak' moved to the front"),
    ("a",     0.05,  4.70, "'weh aku baru buat video ai' / '3 ketul kredit dah habis' / 'gilalah' (dead air 4.70-5.40 cut)"),
    ("b",     5.40, 12.68, "'ha ha... kau buat video ke bela anak gajah' / 'laju betul duit kau habis' / 'kat flow tu satu video sampai 60 kredit'"),
    ("c",    15.40, 19.85, "'patutlah kau order roti, kuah pun kau minta secara ansuran dengan mamak' (nazak line + pause 14.55-15.40 removed)"),
    ("d",    20.15, 24.80, "'pakai livelah je lah' / 'RM39 sebulan dah boleh buat video ai unlimited' / 'bengong'"),
    ("e",    25.20, 30.05, "'mamak, tambah roti telur 2' / 'aku dah jumpa livelah' / 'tak payah berlapar dah'"),
    ("end",  30.07, 33.40, "End card trimmed from 7.0s to 3.3s"),
]

starts = {}
_t = 0.0
for sid, a, b, _ in SEGMENTS:
    starts[sid] = _t
    _t += b - a
TOTAL = round(_t, 3)


def o(src):
    """Source time -> output time (ignores the hook, which is a moved copy)."""
    for sid, a, b, _ in SEGMENTS:
        if sid == "hook":
            continue
        if a - 1e-6 <= src <= b + 1e-6:
            return round(starts[sid] + src - a, 3)
    raise ValueError(f"source time {src} was cut out")


def r(x):
    return round(x, 3)


# ---------------------------------------------------------------------------
# 2. Overlays: (id, start, end, html, js_tweens)
#    In the JS, {S} is replaced by the overlay start time and {E} by its end.
# ---------------------------------------------------------------------------
overlays = []


def ov(oid, start, end, html, js):
    overlays.append(dict(id=oid, start=r(start), end=r(end), html=html, js=js))


# Hook ----------------------------------------------------------------------
ov("ov-flash", 0.0, 0.4, '<div class="full" style="background:#ff1744"></div>', """
tl.fromTo("#ov-flash .full", {opacity: 0.6}, {opacity: 0, duration: 0.35, ease: "power2.out"}, {S});
""")
ov("ov-hook", 0.04, 1.87, """
<div class="layer" style="top:250px">
  <div id="hook1" class="big" style="font-size:120px">1 VIDEO AI</div>
  <div id="hook2" class="big lime" style="font-size:128px;margin-top:18px">= 60 KREDIT?!</div>
  <div id="hook3" class="chip" style="margin-top:34px">dompet nazak &#x1F480;</div>
</div>""", """
tl.from("#hook1", {scale: 2.4, opacity: 0, duration: 0.3, ease: "back.out(2)"}, {S});
tl.from("#hook2", {scale: 2.4, opacity: 0, rotation: -6, duration: 0.3, ease: "back.out(2)"}, {S} + 0.22);
tl.from("#hook3", {y: 40, opacity: 0, duration: 0.25, ease: "power2.out"}, {S} + 0.55);
tl.to("#ov-hook .layer", {y: -60, opacity: 0, duration: 0.2, ease: "power2.in"}, {E} - 0.2);
""")
ov("ov-rewind", 1.72, 2.06, """
<div class="full" style="background:#fff"></div>
<div class="layer" style="top:780px"><span class="emo big-emo" style="font-size:190px">&#x23EA;</span></div>""", """
tl.fromTo("#ov-rewind .full", {opacity: 0}, {opacity: 0.85, duration: 0.12, ease: "none"}, {S});
tl.to("#ov-rewind .full", {opacity: 0, duration: 0.2, ease: "power2.out"}, {S} + 0.14);
tl.fromTo("#ov-rewind .emo", {x: 160, opacity: 0}, {x: -160, opacity: 1, duration: 0.3, ease: "none"}, {S});
""")

# Act 1: credits gone ---------------------------------------------------------
ov("ov-credit", o(2.0), o(4.66), """
<div id="credit" class="panel" style="left:70px;top:220px;width:430px">
  <div class="label">KREDIT AI</div>
  <div class="numwrap">
    <span id="n3" class="num">3</span><span id="n2" class="num">2</span>
    <span id="n1" class="num">1</span><span id="n0" class="num" style="color:#ff1744">0</span>
  </div>
  <div class="bar"><div id="credbar" class="fill"></div></div>
</div>""", """
tl.from("#credit", {x: -520, duration: 0.35, ease: "back.out(1.6)"}, {S});
tl.set("#n2, #n1, #n0", {opacity: 0}, {S});
tl.set("#n3", {opacity: 0}, {S} + 0.55); tl.set("#n2", {opacity: 1}, {S} + 0.55);
tl.set("#n2", {opacity: 0}, {S} + 0.95); tl.set("#n1", {opacity: 1}, {S} + 0.95);
tl.set("#n1", {opacity: 0}, {S} + 1.35); tl.set("#n0", {opacity: 1}, {S} + 1.35);
tl.to("#credbar", {scaleX: 0.66, duration: 0.15}, {S} + 0.55);
tl.to("#credbar", {scaleX: 0.33, duration: 0.15}, {S} + 0.95);
tl.to("#credbar", {scaleX: 0.0, duration: 0.15}, {S} + 1.35);
tl.to("#credit", {x: 16, duration: 0.05, repeat: 5, yoyo: true, ease: "none"}, {S} + 1.4);
tl.to("#credit", {x: -520, duration: 0.3, ease: "power2.in"}, {E} - 0.3);
""")
ov("ov-gila", o(4.0), o(4.69), """
<div class="layer" style="top:560px"><div id="gila" class="big" style="font-size:140px;-webkit-text-stroke-color:#b00020">GILALAH <span class="emo">&#x1F92F;</span></div></div>""", """
tl.from("#gila", {scale: 0, rotation: -12, duration: 0.45, ease: "elastic.out(1, 0.45)"}, {S});
""")

# Act 2: friend roasts him ------------------------------------------------------
ov("ov-laugh", o(5.45), o(6.75), """
<span class="emo abs" style="left:110px;top:430px;font-size:150px">&#x1F602;</span>
<span class="emo abs" style="left:800px;top:380px;font-size:170px">&#x1F602;</span>
<span class="emo abs" style="left:470px;top:250px;font-size:130px">&#x1F602;</span>""", """
tl.from("#ov-laugh .emo", {scale: 0, y: 80, duration: 0.3, stagger: 0.12, ease: "back.out(2.5)"}, {S});
tl.to("#ov-laugh .emo", {y: -40, rotation: 12, duration: 0.25, repeat: 3, yoyo: true, ease: "sine.inOut"}, {S} + 0.4);
""")
ov("ov-gajah", o(6.75), o(8.45), """
<div class="layer" style="top:190px">
  <div id="gajahT" class="big" style="font-size:88px">BELA ANAK GAJAH?!</div>
</div>
<span id="gajahE" class="emo abs" style="left:770px;top:330px;font-size:190px">&#x1F418;</span>""", """
tl.from("#gajahE", {scale: 0, rotation: -30, duration: 0.4, ease: "back.out(2)"}, {S});
tl.from("#gajahT", {y: 60, opacity: 0, duration: 0.3, ease: "power3.out"}, {S} + 0.18);
tl.to("#gajahE", {rotation: 8, duration: 0.3, repeat: 3, yoyo: true, ease: "sine.inOut"}, {S} + 0.5);
""")

BILLS = [(-330, -700, -40), (-140, -820, 25), (60, -760, -15), (250, -880, 35),
         (390, -640, -28), (-420, -520, 18), (180, -560, 50)]
bill_html = "".join(f'<div class="bill" id="bill{i}">RM</div>' for i in range(len(BILLS)))
bill_js = "".join(
    f'tl.fromTo("#bill{i}", {{x: 0, y: 0, rotation: 0, opacity: 1, scale: 0.6}}, '
    f'{{x: {dx}, y: {dy}, rotation: {rot * 6}, scale: 1, opacity: 0, duration: 1.2, ease: "power2.out"}}, {{S}} + {0.07 * i:.2f});\n'
    for i, (dx, dy, rot) in enumerate(BILLS))
ov("ov-money", o(8.5), o(10.0), f'<div class="layer" style="top:980px;height:0">{bill_html}</div>'
   '<div class="layer" style="top:300px"><div id="moneyT" class="big lime" style="font-size:96px">DUIT TERBANG &#x1F4B8;</div></div>',
   bill_js + 'tl.from("#moneyT", {scale: 0.3, opacity: 0, duration: 0.3, ease: "back.out(2)"}, {S} + 0.1);\n')

ov("ov-stamp", o(11.5), o(12.66), """
<div class="layer" style="top:330px">
  <div id="stamp" class="stamp"><div style="font-size:150px;line-height:1">60 KREDIT</div>
  <div style="font-size:60px;margin-top:6px">UNTUK 1 VIDEO &#x1F631;</div></div>
</div>""", """
tl.fromTo("#stamp", {scale: 3, opacity: 0, rotation: -2}, {scale: 1, opacity: 1, rotation: -8, duration: 0.16, ease: "power4.in"}, {S});
""")

# Act 3: the roast + the fix -----------------------------------------------
ov("ov-receipt", o(18.4), o(19.84), """
<div id="receipt" class="receipt" style="right:50px;top:170px">
  <div style="text-align:center;font-weight:700">RESIT MAMAK</div>
  <div>------------------</div>
  <div>Roti kosong  x1</div><div>Kuah         x1</div>
  <div>------------------</div>
  <div style="font-weight:700">BAYAR: ANSURAN</div>
  <div style="font-weight:700;color:#d50000">3 BULAN &#x1F62D;</div>
</div>""", """
tl.from("#receipt", {y: -700, rotation: 8, duration: 0.5, ease: "back.out(1.4)"}, {S});
tl.to("#receipt", {x: 600, duration: 0.25, ease: "power2.in"}, {E} - 0.25);
""")
ov("ov-logo", o(20.25), o(21.45), """
<div class="layer" style="top:300px">
  <div id="logo" class="logo"><span class="playdot"><span class="tri"></span></span>Livelah</div>
</div>
<span class="emo abs spark" style="left:170px;top:250px;font-size:80px">&#x2728;</span>
<span class="emo abs spark" style="left:850px;top:240px;font-size:95px">&#x2728;</span>
<span class="emo abs spark" style="left:880px;top:470px;font-size:70px">&#x2728;</span>
<span class="emo abs spark" style="left:120px;top:480px;font-size:60px">&#x2728;</span>""", """
tl.from("#logo", {scale: 0, rotation: 10, duration: 0.5, ease: "elastic.out(1, 0.5)"}, {S});
tl.from("#ov-logo .spark", {scale: 0, opacity: 0, duration: 0.3, stagger: 0.08, ease: "back.out(3)"}, {S} + 0.15);
tl.to("#ov-logo .spark", {scale: 0.6, duration: 0.25, repeat: 3, yoyo: true, ease: "sine.inOut"}, {S} + 0.5);
""")
ov("ov-price", o(21.5), o(22.98), """
<div id="price" class="price" style="left:560px;top:330px"><span class="hole"></span>
  <div style="font-size:150px;line-height:1">RM39</div><div style="font-size:62px">/bulan</div></div>""", """
tl.from("#price", {rotation: -35, y: -500, duration: 0.55, ease: "elastic.out(1, 0.4)"}, {S});
tl.to("#price", {rotation: 4, duration: 0.4, repeat: 1, yoyo: true, ease: "sine.inOut"}, {S} + 0.6);
""")
UNL = "UNLIMITED"
ov("ov-unlim", o(23.0), o(24.22), '<div class="layer" style="top:330px"><div class="big lime glow" style="font-size:150px">'
   + "".join(f'<span class="u">{c}</span>' for c in UNL)
   + '</div><div id="unlimSub" class="big" style="font-size:80px;margin-top:16px">VIDEO AI &#x221E;</div></div>', """
tl.from("#ov-unlim .u", {y: 120, opacity: 0, duration: 0.3, stagger: 0.04, ease: "back.out(2.5)"}, {S});
tl.from("#unlimSub", {scale: 0, duration: 0.35, ease: "back.out(2)"}, {S} + 0.35);
""")
ov("ov-bengong", o(24.25), o(24.79), """
<div class="layer" style="top:360px"><div id="burst" class="burstwrap"><div class="burst"></div><div class="big" style="font-size:104px;position:relative;-webkit-text-stroke-color:#b00020">BENGONG!</div></div></div>""", """
tl.from("#burst", {scale: 0, rotation: -25, duration: 0.25, ease: "back.out(3)"}, {S});
""")

# Act 4: happy ending -------------------------------------------------------
ov("ov-telur", o(26.0), o(27.2), """
<div class="layer" style="top:330px"><div id="telur" class="pill">+2 ROTI TELUR <span class="emo">&#x1F373;</span></div></div>""", """
tl.from("#telur", {scale: 0, y: 60, duration: 0.4, ease: "back.out(2.5)"}, {S});
tl.to("#telur", {y: -100, opacity: 0, duration: 0.3, ease: "power2.in"}, {E} - 0.3);
""")
ov("ov-jumpa", o(27.25), o(28.45), """
<span class="emo abs spark2" style="left:700px;top:930px;font-size:90px">&#x2728;</span>
<span class="emo abs spark2" style="left:930px;top:1010px;font-size:70px">&#x2728;</span>
<span class="emo abs spark2" style="left:760px;top:1200px;font-size:80px">&#x2728;</span>
<div class="layer" style="top:330px"><div id="jumpa" class="pill" style="background:#6b21e8;color:#fff">JUMPA DAH! &#x1F64C;</div></div>""", """
tl.from("#ov-jumpa .spark2", {scale: 0, rotation: -90, duration: 0.35, stagger: 0.1, ease: "back.out(3)"}, {S});
tl.from("#jumpa", {scale: 0, duration: 0.35, ease: "back.out(2.5)"}, {S} + 0.1);
""")
ov("ov-kenyang", o(28.5), o(30.04), """
<div class="layer" style="top:330px"><div id="kenyang" class="pill" style="background:#00c853;color:#fff;border-color:#fff">&#x2705; TAK PAYAH BERLAPAR</div></div>""", """
tl.from("#kenyang", {scale: 0, rotation: 6, duration: 0.45, ease: "elastic.out(1, 0.5)"}, {S});
""")

# End card -------------------------------------------------------------------
ov("ov-cta", o(30.07), o(33.39), """
<div id="ring" class="ring" style="left:86px;top:1670px;width:904px;height:136px"></div>
<div id="ring2" class="ring" style="left:86px;top:1670px;width:904px;height:136px"></div>
<span id="tap" class="emo abs" style="left:800px;top:1720px;font-size:150px">&#x1F446;</span>""", """
tl.fromTo("#ring", {scale: 1, opacity: 1}, {scale: 1.15, opacity: 0, duration: 0.9, repeat: 3, ease: "power1.out"}, {S} + 0.2);
tl.fromTo("#ring2", {scale: 1, opacity: 1}, {scale: 1.15, opacity: 0, duration: 0.9, repeat: 2, ease: "power1.out"}, {S} + 0.65);
tl.from("#tap", {x: 260, y: 300, opacity: 0, duration: 0.45, ease: "power3.out"}, {S} + 0.3);
tl.to("#tap", {scale: 0.82, duration: 0.1, repeat: 1, yoyo: true}, {S} + 0.85);
tl.to("#tap", {scale: 0.82, duration: 0.1, repeat: 1, yoyo: true}, {S} + 2.2);
""")

# Camera moves on #cam (wraps the video clips) ---------------------------------
CAM_JS = f"""
tl.fromTo("#cam", {{scale: 1.1}}, {{scale: 1.02, duration: 1.87, ease: "power1.out"}}, 0);
tl.set("#cam", {{scale: 1}}, 1.87);
tl.to("#cam", {{x: 22, duration: 0.04, ease: "none"}}, {o(4.0)});
tl.to("#cam", {{x: -18, duration: 0.05, ease: "none"}}, {r(o(4.0) + 0.04)});
tl.to("#cam", {{x: 14, duration: 0.05, ease: "none"}}, {r(o(4.0) + 0.09)});
tl.to("#cam", {{x: -9, duration: 0.05, ease: "none"}}, {r(o(4.0) + 0.14)});
tl.to("#cam", {{x: 0, duration: 0.06, ease: "none"}}, {r(o(4.0) + 0.19)});
tl.to("#cam", {{scale: 1.13, duration: 0.08, ease: "power2.out"}}, {o(11.5)});
tl.to("#cam", {{scale: 1, duration: 0.5, ease: "power2.out"}}, {r(o(11.5) + 0.08)});
tl.to("#cam", {{scale: 1.08, duration: 1.2, ease: "sine.inOut"}}, {o(20.25)});
tl.to("#cam", {{scale: 1, duration: 0.15, ease: "power2.out"}}, {r(o(21.45))});
tl.to("#cam", {{scale: 1.22, rotation: 2.5, duration: 0.07, ease: "power2.out"}}, {o(24.25)});
tl.to("#cam", {{scale: 1, rotation: 0, duration: 0.4, ease: "power2.out"}}, {r(o(24.25) + 0.07)});
"""

# ---------------------------------------------------------------------------
# 3. Sound effects: (output time, file, volume)
# ---------------------------------------------------------------------------
SFX = [
    (0.00, "boom", 0.9), (1.70, "rewind", 0.5), (1.84, "whoosh", 0.55),
    (r(o(2.0) + 0.55), "blip", 0.45), (r(o(2.0) + 0.95), "blip", 0.45), (r(o(2.0) + 1.35), "buzz", 0.4),
    (o(4.0), "boom", 0.7),
    (o(5.45), "pop", 0.5), (r(o(5.45) + 0.12), "pop", 0.5), (r(o(5.45) + 0.24), "pop", 0.5),
    (o(6.75), "trumpet", 0.35),
    (o(8.5), "whoosh", 0.55), (r(o(8.5) + 0.05), "kaching", 0.35),
    (r(o(10.02) - 0.1), "whoosh", 0.3),
    (o(11.5), "stamp", 0.85),
    (o(18.4), "printer", 0.45),
    (o(20.25), "sparkle", 0.55),
    (o(21.5), "kaching", 0.6),
    (r(o(23.0) - 0.1), "riser", 0.45),
    (o(24.25), "bonk", 0.75),
    (o(26.0), "ding", 0.5),
    (o(27.25), "sparkle", 0.45),
    (o(28.5), "chime", 0.5),
    (o(30.07), "whoosh", 0.5),
    (r(o(30.07) + 0.85), "click", 0.7), (r(o(30.07) + 2.2), "click", 0.7),
]

# ---------------------------------------------------------------------------
# 4. Write index.html
# ---------------------------------------------------------------------------
CSS = """
html, body { margin: 0; background: #000; }
#root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #000;
        font-family: "Montserrat", "Poppins", "Noto Color Emoji", sans-serif; }
#cam { position: absolute; inset: 0; transform-origin: 50% 50%; }
#cam video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ov { position: absolute; inset: 0; pointer-events: none; }
.full { position: absolute; inset: 0; }
.layer { position: absolute; left: 0; width: 1080px; display: flex; flex-direction: column; align-items: center; }
.abs { position: absolute; }
.emo { font-family: "Noto Color Emoji", sans-serif; display: inline-block; line-height: 1; }
.big { font-weight: 900; color: #fff; text-align: center; line-height: 1; letter-spacing: -1px;
       -webkit-text-stroke: 16px #3b0f8c; paint-order: stroke fill; text-shadow: 0 10px 0 rgba(0,0,0,.35);
       display: inline-block; }
.big .emo { -webkit-text-stroke: 0; text-shadow: none; }
.lime { color: #D7F542; }
.glow { text-shadow: 0 0 30px rgba(215,245,66,.9), 0 10px 0 rgba(0,0,0,.35); }
.u { display: inline-block; }
.chip { display: inline-block; font-weight: 800; font-size: 54px; color: #fff; background: #d50000;
        padding: 12px 34px; border-radius: 40px; border: 6px solid #fff; }
.panel { position: absolute; background: rgba(22,10,48,.9); border: 7px solid #D7F542; border-radius: 36px;
         padding: 22px 30px 28px; color: #fff; box-shadow: 0 14px 0 rgba(0,0,0,.3); }
.panel .label { font-weight: 800; font-size: 44px; letter-spacing: 2px; color: #D7F542; }
.numwrap { position: relative; height: 150px; }
.num { position: absolute; left: 0; top: 0; font-weight: 900; font-size: 150px; line-height: 1; display: inline-block; }
.bar { height: 26px; border-radius: 13px; background: rgba(255,255,255,.2); overflow: hidden; }
.fill { width: 100%; height: 100%; background: linear-gradient(90deg,#ff1744,#D7F542); transform-origin: 0 50%; }
.bill { position: absolute; left: -115px; top: -55px; width: 230px; height: 110px; border-radius: 14px;
        background: linear-gradient(135deg,#1b8f3a,#5fd068); border: 6px solid #e8ffe9; color: #e8ffe9;
        font-weight: 900; font-size: 58px; display: flex; align-items: center; justify-content: center; }
.stamp { display: inline-block; font-weight: 900; color: #ff1744; background: rgba(255,255,255,.94);
         border: 16px solid #ff1744; border-radius: 30px; padding: 26px 40px; text-align: center; }
.receipt { position: absolute; width: 580px; background: #fffdf3; color: #222; padding: 30px 30px 50px;
           font-family: "DejaVu Sans Mono", monospace; font-size: 42px; line-height: 1.35;
           clip-path: polygon(0 0,100% 0,100% 94%,95% 100%,90% 94%,85% 100%,80% 94%,75% 100%,70% 94%,65% 100%,60% 94%,55% 100%,50% 94%,45% 100%,40% 94%,35% 100%,30% 94%,25% 100%,20% 94%,15% 100%,10% 94%,5% 100%,0 94%);
           box-shadow: 0 10px 30px rgba(0,0,0,.4); transform-origin: 50% 0; }
.receipt div { white-space: pre; }
.logo { display: inline-flex; align-items: center; gap: 26px; font-weight: 900; font-size: 116px; color: #fff;
        background: linear-gradient(135deg,#8b3dff,#5a12c9); padding: 30px 60px 34px 36px; border-radius: 56px;
        border: 8px solid #fff; box-shadow: 0 16px 0 rgba(0,0,0,.3); }
.playdot { width: 118px; height: 118px; border-radius: 50%; background: #D7F542; display: flex; align-items: center; justify-content: center; }
.tri { width: 0; height: 0; border-left: 44px solid #5a12c9; border-top: 28px solid transparent; border-bottom: 28px solid transparent; margin-left: 12px; }
.price { position: absolute; background: #D7F542; color: #2a0b6b; font-weight: 900; text-align: center;
         padding: 70px 46px 34px; border-radius: 30px; border: 8px solid #2a0b6b; transform-origin: 50% 0;
         box-shadow: 0 14px 0 rgba(0,0,0,.3); }
.price .hole { position: absolute; left: 50%; top: 22px; width: 30px; height: 30px; margin-left: -15px; border-radius: 50%; background: #2a0b6b; }
.burstwrap { position: relative; width: 860px; height: 460px; display: flex; align-items: center; justify-content: center; }
.burst { position: absolute; inset: 0; background: #FFD600;
         clip-path: polygon(50% 0,58% 22%,78% 6%,74% 30%,100% 26%,82% 46%,100% 62%,76% 66%,84% 94%,60% 76%,50% 100%,40% 76%,16% 94%,24% 66%,0 62%,18% 46%,0 26%,26% 30%,22% 6%,42% 22%); }
.pill { display: inline-block; white-space: nowrap; font-weight: 900; font-size: 72px; color: #2a0b6b; background: #fff;
        border: 8px solid #D7F542; border-radius: 70px; padding: 22px 50px; box-shadow: 0 14px 0 rgba(0,0,0,.3); }
.ring { position: absolute; border: 12px solid #fff; border-radius: 70px; box-shadow: 0 0 30px rgba(255,255,255,.8); }
"""


def assign_tracks(items, first):
    """Greedy: give overlapping clips different data-track-index values."""
    tracks = []  # end time per track
    out = []
    for st, en in items:
        for i, tend in enumerate(tracks):
            if tend <= st + 1e-6:
                tracks[i] = en
                out.append(first + i)
                break
        else:
            tracks.append(en)
            out.append(first + len(tracks) - 1)
    return out


def build_html():
    lines = []
    # video + dialogue audio clips
    vid, aud = [], []
    for sid, a, b, note in SEGMENTS:
        st, du = r(starts[sid]), r(b - a)
        vid.append(f'      <!-- {note} -->\n'
                   f'      <video id="v-{sid}" class="clip" data-start="{st}" data-duration="{du}" data-track-index="0" '
                   f'data-media-start="{a}" src="assets/source.mp4" muted playsinline></video>')
        aud.append(f'  <audio id="a-{sid}" data-start="{st}" data-duration="{du}" data-track-index="1" '
                   f'data-media-start="{a}" data-volume="1" src="assets/source.mp4"></audio>')
    ov_tracks = assign_tracks([(x["start"], x["end"]) for x in overlays], 2)
    ov_html, ov_js = [], []
    for x, tr in zip(overlays, ov_tracks):
        ov_html.append(f'  <div id="{x["id"]}" class="clip ov" data-start="{x["start"]}" '
                       f'data-duration="{r(x["end"] - x["start"])}" data-track-index="{tr}">{x["html"]}\n  </div>')
        ov_js.append(f'  // {x["id"]}  {x["start"]}s - {x["end"]}s\n' +
                     "\n".join("  " + l for l in x["js"].strip().replace("{S}", str(x["start"])).replace("{E}", str(x["end"])).splitlines()))
    sfx_sorted = sorted(SFX)
    lens = {}
    import wave
    for _, name, _ in sfx_sorted:
        with wave.open(os.path.join(ROOT, "assets", "sfx", name + ".wav")) as w:
            lens[name] = w.getnframes() / w.getframerate()
    sfx_tracks = assign_tracks([(t, t + lens[n]) for t, n, _ in sfx_sorted], 20)
    sfx_html = [f'  <audio id="sfx-{i:02d}-{n}" data-start="{t}" data-duration="{r(lens[n])}" data-track-index="{tr}" '
                f'data-volume="{v}" src="assets/sfx/{n}.wav"></audio>'
                for i, ((t, n, v), tr) in enumerate(zip(sfx_sorted, sfx_tracks))]

    html = f"""<!doctype html>
<!-- GENERATED by tools/generate.py - edit that file, then re-run it. -->
<html lang="ms">
<head>
<meta charset="utf-8">
<title>Livelah - edit (HyperFrames)</title>
<style>{CSS}</style>
</head>
<body>
<div id="root" data-composition-id="{COMP_ID}" data-start="0" data-duration="{TOTAL}" data-width="{W}" data-height="{H}">

  <!-- Track 0: picture (cut list from tools/generate.py SEGMENTS) -->
  <div id="cam">
{chr(10).join(vid)}
  </div>

  <!-- Track 1: dialogue / original audio, same cuts -->
{chr(10).join(aud)}

  <!-- Tracks 2+: motion graphics -->
{chr(10).join(ov_html)}

  <!-- Tracks 20+: sound effects -->
{chr(10).join(sfx_html)}
</div>

<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({{ paused: true }});

  // Camera punch-ins / shake on the picture
{chr(10).join("  " + l for l in CAM_JS.strip().splitlines())}

{chr(10).join(ov_js)}

  // Make the timeline exactly as long as the edit
  tl.set({{}}, {{}}, {TOTAL});

  window.__timelines = window.__timelines || {{}};
  window.__timelines["{COMP_ID}"] = tl;
</script>
</body>
</html>
"""
    return html


def main():
    with open(os.path.join(ROOT, "index.html"), "w") as f:
        f.write(build_html())
    edl = dict(
        composition=COMP_ID, total=TOTAL, width=W, height=H,
        segments=[dict(id=s, src_in=a, src_out=b, out_start=r(starts[s]), note=n) for s, a, b, n in SEGMENTS],
        overlays=[dict(id=x["id"], start=x["start"], end=x["end"]) for x in overlays],
        sfx=[dict(t=t, file=f"assets/sfx/{n}.wav", volume=v) for t, n, v in sorted(SFX)],
    )
    os.makedirs(os.path.join(ROOT, "edit"), exist_ok=True)
    with open(os.path.join(ROOT, "edit", "edl.json"), "w") as f:
        json.dump(edl, f, indent=2, ensure_ascii=False)
    print(f"index.html written - total {TOTAL}s, {len(overlays)} overlays, {len(SFX)} SFX")


if __name__ == "__main__":
    main()
