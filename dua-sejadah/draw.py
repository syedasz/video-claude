"""Alat lukisan vektor (cairo), daripada projek zakat-jual-rumah."""
import cairocffi as C
from math import sin,cos,pi,exp
hx=lambda s:tuple(int(s[i:i+2],16)/255 for i in(0,2,4))
CREAM,INK,GOLD,CORAL=hx('FFF4DE'),hx('1D1B2E'),hx('FFC94D'),hx('F0563F')
SKIN,TEAL,NAVY=hx('D9A27C'),hx('2F8F8C'),hx('243056')
cl=lambda x,a=0.,b=1.:max(a,min(b,x))
eo=lambda x:1-(1-cl(x))**3
sm=lambda x:(lambda y:y*y*(3-2*y))(cl(x))
mix=lambda a,b,u:tuple(p+(q-p)*u for p,q in zip(a,b))
def back(x):
    x=cl(x);k=1.9;return 1+(k+1)*(x-1)**3+k*(x-1)**2
class G:
    def __init__(s,c):s.c=c
    def col(s,c,a=1):s.c.set_source_rgba(*c,a)
    def circ(s,x,y,r,c,a=1,sx=1,sy=1):
        k=s.c;s.col(c,a);k.save();k.translate(x,y);k.scale(sx,sy);k.new_path();k.arc(0,0,max(r,0),0,2*pi);k.restore();k.fill()
    def ring(s,x,y,r,w,c,a=1):s.col(c,a);s.c.new_path();s.c.set_line_width(w);s.c.arc(x,y,max(r,0),0,2*pi);s.c.stroke()
    def line(s,pts,w,c,a=1):
        s.col(c,a);s.c.new_path();s.c.set_line_width(w);s.c.set_line_cap(1);s.c.set_line_join(1)
        for p in pts:s.c.line_to(*p)
        s.c.stroke()
    def poly(s,pts,c,a=1):
        s.col(c,a);s.c.new_path()
        for p in pts:s.c.line_to(*p)
        s.c.close_path();s.c.fill()
    def path(s,m,cs,c,a=1):
        s.col(c,a);s.c.new_path();s.c.move_to(*m)
        for q in cs:(s.c.curve_to if len(q)==6 else s.c.line_to)(*q)
        s.c.close_path();s.c.fill()
    def rr(s,x,y,w,h,r,c,a=1):
        k=s.c;k.new_path();k.arc(x+w-r,y+r,r,-pi/2,0);k.arc(x+w-r,y+h-r,r,0,pi/2);k.arc(x+r,y+h-r,r,pi/2,pi);k.arc(x+r,y+r,r,pi,1.5*pi);k.close_path();s.col(c,a);k.fill()
    def glow(s,x,y,r,c,a=1):
        g=C.RadialGradient(x,y,0,x,y,r);g.add_color_stop_rgba(0,*c,a);g.add_color_stop_rgba(.35,*c,a*.36);g.add_color_stop_rgba(1,*c,0)
        s.c.set_source(g);s.c.new_path();s.c.arc(x,y,r,0,2*pi);s.c.fill()
    # lelaki tanpa wajah, tinggi 100 unit, tapak kaki di (x,y). arms: [(siku),(tangan)] kiri dan kanan
    def man(s,x,y,h,d=1,arms=(((-15,-60),(-14,-44)),((15,-60),(14,-44))),walk=None,squat=0,lean=0,shirt=CORAL,pants=NAVY,back_view=0):
        h=h if abs(h)>.5 else .5
        k=s.c;k.save();k.translate(x,y);k.rotate(lean);k.scale(d*h/100,h/100);q=squat*9;w=0 if walk is None else sin(walk*pi)
        for e in(-1,1):
            f=e*(5 if walk is None else 13*w);kn=(e*4+(e*squat*7 if walk is None else f*.55+2),-24+q*.4);ft=(e*5.5 if walk is None else f,-2-(max(0,e*cos(walk*pi))*4 if walk is not None else 0))
            s.line([(e*3.5,-46+q),kn,ft],8.4,pants if e<0 else mix(pants,(1,1,1),.08));s.line([ft,(ft[0]+(4 if walk is not None else e*2.5),ft[1])],5,INK)
        k.translate(0,q);sh=mix(shirt,(0,0,0),.14)
        if back_view==0:s.line([(-9,-73),*arms[0]],6.4,sh);s.circ(*arms[0][-1],3.4,SKIN)
        s.line([(0,-78),(0,-83)],6,SKIN);s.path((-10,-77),[(-12,-65,-10,-52,-9.5,-43),(9.5,-43),(10,-52,12,-65,10,-77),(5,-80,-5,-80,-10,-77)],shirt)
        s.line([(9,-73),*arms[1]],6.4,mix(shirt,(1,1,1),.12));s.circ(*arms[1][-1],3.4,SKIN)
        s.circ(0,-90,8.2,SKIN,1,.94,1.08);k.new_path();k.arc(-.3,-91.5,8.9,pi*.9,pi*2.02);k.curve_to(5,-94,-3,-95,-8.4,-88);k.close_path();s.col(INK);k.fill();k.restore()
