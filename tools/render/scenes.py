import sys; sys.path.insert(0,'.')
from geo import *; from st import *
import random
def link(o): bpy.context.collection.objects.link(o); return o
def obj(): return bpy.context.object
def smooth(o): 
    o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); return o
def box(l,s,m,b=.3,r=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=l); o=obj(); o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.rotation_euler=[math.radians(x) for x in r]
    if b: d=o.modifiers.new('b','BEVEL'); d.width=b; d.segments=6; d.limit_method='NONE'
    smooth(o); d=o.modifiers.new('w','WEIGHTED_NORMAL'); return setm(o,m)
def cyl(l,r,h,m,rot=(0,0,0),r2=None,b=.08,v=96):
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=h,location=l,rotation=[math.radians(x) for x in rot]); o=obj()
    if b: d=o.modifiers.new('b','BEVEL'); d.width=b; d.segments=4; d.limit_method='ANGLE'
    smooth(o); o.modifiers.new('w','WEIGHTED_NORMAL'); return setm(o,m)
def sph(l,r,m,sc=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=r,location=l); o=obj(); o.scale=sc; smooth(o); return setm(o,m)
def tor(l,R,r,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=160,minor_segments=24,location=l,rotation=[math.radians(x) for x in rot]); o=obj(); smooth(o); return setm(o,m)
def rod(p,r,m,name='rod'): return setm(tube(p,r if isinstance(r,list) else [r]*len(p),name),m)
def arch(x,y,z,w,h,m,depth=1,hole=None):
    """solid arch panel, or an arch-shaped opening through a wall when hole=(W,H)"""
    c=bpy.data.curves.new('arch','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=depth/2; c.bevel_depth=.06; c.bevel_resolution=3
    def poly(P):
        s=c.splines.new('POLY'); s.points.add(len(P)-1); s.use_cyclic_u=True
        for p,(a,b) in zip(s.points,P): p.co=(a,b,0,1)
    r=w/2; P=[(-r,0),(r,0)]+[(r*math.cos(t),h-r+r*math.sin(t)) for t in np.linspace(0,math.pi,64)]
    poly(P)
    if hole: W,H=hole; poly([(-W/2,-.01),(-W/2,H),(W/2,H),(W/2,-.01)])
    o=link(bpy.data.objects.new('arch',c)); o.location=(x,y,z); o.rotation_euler=(math.pi/2,0,0); return setm(o,m)
def cyc(col,z=-14,back=46):
    P=[(-300,z)]+[(back-26+26*math.sin(t),z+26-26*math.cos(t)) for t in np.linspace(0,math.pi/2,40)]+[(back,260)]
    m=bpy.data.meshes.new('c'); v=[(x,y,h) for y,h in P for x in(-300,300)]; m.from_pydata(v,[],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(P)-1)]); o=smooth(link(bpy.data.objects.new('c',m)))
    return setm(o,mat('cyc',col,.75))
def M():
    class m: pass
    m.gold=mat('gold','#cfae74',.2,1); m.steel=mat('steel','#d5dde8',.14,1); m.navy=mat('navy','#16294d',.35,coat=.4); m.ivory=mat('iv','#f3f0e9',.55)
    m.blue=mat('blue','#2476C7',.4,coat=.3); m.ice=mat('ice','#c9dcf0',.5); m.glass=mat('glass','#eaf3ff',.03,trans=1,ior=1.32); m.green=mat('gr','#4f6b5c',.6); m.white=mat('wh','#fbfaf7',.5)
    m.mirror=mat('mir','#eef4fb',.01,1); m.glow=mat('glow','#ffd79a',.4,emit=5); m.lamp=mat('lamp','#fff0d8',.4,emit=9)
    m.enam=mat('en','#f6f3ec',.18,coat=.6,sss=.3); return m
def studio(dark=False):
    if dark:
        cyc('#132444'); world('#6f9ad6',.12); area((-34,-40,44),(0,0,-2),26,26000,'#fff1dd'); area((44,16,16),(0,0,-2),12,38000,'#7db8ff',40); area((-40,20,8),(0,0,-4),10,20000,'#4a90f0',40)
    else:
        cyc('#e6eef7'); world('#d3e3f7',.4); area((-40,-26,50),(0,0,-3),18,50000,'#ffeedb'); area((46,10,18),(0,0,-3),14,26000,'#8fc2ff',40); area((0,40,60),(0,46,10),40,30000,'#f4f9ff')
    return M()
def tooth_at(k,z=2.6,rx=14,ry=8,rz=-28,m=None,x=0):
    o=molar(k); setm(o,m or tooth()); 
    return place(o,x,0,z,rx,ry,rz)
def place(o,x,y,z,rx,ry,rz):
    o.rotation_mode='XYZ'; o.location=(x,y,z); o.rotation_euler=[math.radians(a) for a in(rx,ry,rz)]; return o
def mirror(m,tip,ang,L=30,R=3.6):
    e=bpy.data.objects.new('e',None); link(e); parts=[tor((0,0,0),R,.32,m.gold),cyl((0,0,-.1),R,.3,m.mirror,b=0),rod([(0,R,0),(0,R+2.2,-.1),(0,R+5,-1.8),(0,R+7,-3)],.3,m.steel),rod([(0,R+7,-3),(0,R+7+L*.9,-3-L*.55)],.72,m.steel)]
    for i in range(7): parts.append(tor((0,R+11+i*.55,-3-(4+i*.55)*.61),.74,.12,m.gold,(90-31,0,0)))
    for p in parts: p.parent=e
    e.location=tip; e.rotation_euler=[math.radians(a) for a in ang]; return e
C85=lambda z=4:cam((0,-104,20),(0,0,-1.2),114)
def s_consult():
    m=studio(); tooth_at('full',2.4,14,-4,-24,x=-2.6); mirror(m,(6.4,-4.5,4.2),(62,16,-150),26,3.9); C85()
def s_clean():
    m=studio(); tooth_at('full',2.6,18,8,-30); random.seed(5)
    b=mat('bub','#f2f8ff',.0,trans=1,ior=1.2,coat=.3)
    for i in range(46):
        t=i/46*math.tau*2.3; r=8.2+random.uniform(-1,2.6); s=random.choice([.25,.35,.5,.5,.8,1.25,1.7])
        z=-9+i/46*19+random.uniform(-.8,.8); sph((r*math.cos(t),r*math.sin(t)*.8,z),s,b if s>.4 else m.white)
    C85()
def s_fill():
    m=studio(); tooth_at('cavity',-1.4,46,4,-22,x=-1.6); o=molar('inlay'); setm(o,m.gold); place(o,4.4,-6.2,2.6,46,4,-22); C85()
def s_root():
    m=studio(True); g=mat('gt','#dcebff',.04,trans=1,ior=1.16,coat=.7); e=bpy.data.objects.new('e',None); link(e)
    o=molar('full'); setm(o,g); L=canals(); gc=mat('gc','#ffc46b',.3,emit=2.6)
    for c in L: setm(c,gc); c.parent=e
    o.parent=e; place(e,0,0,3,10,6,-20); C85()
def s_extract():
    m=studio(); lo=(-10,-9,-7);X,Y,Z=grid(lo,(10,9,3),.14)
    f=smax(np.sqrt(X**2+(Y*1.12)**2)-8.6,np.abs(Z+2.3)-3.3,2.6); f=smax(f,-(smin(crown(X,Y,Z-1.6),roots(X,Y,Z-1.6),2.6)-.25),5)
    p=setm(mesh(f,lo,.14,'plinth'),mat('pl','#b9d2ec',.35,coat=.4,sss=.2)); 
    e=bpy.data.objects.new('e',None); link(e); p.parent=e; p.location=(0,0,-7.4); o=molar('full'); setm(o,tooth()); o.parent=e; o.location=(0,0,5.4)
    place(e,0,0,.2,20,0,-24); tor((0,0,-6.2),8.72,.16,m.gold).parent=e; C85()
def s_crown():
    m=studio(); e=bpy.data.objects.new('e',None); link(e)
    a=setm(molar('prep'),tooth('pr',-.8,.6,'#e9d9bd')); b=setm(molar('crown'),m.enam); a.parent=e; b.parent=e; a.location=(0,0,-1.6); b.location=(0,0,4.0)
    r=tor((0,0,2.0),6.9,.13,m.gold); r.parent=e; place(e,0,0,1.8,10,6,-26); C85()
def s_smile():
    m=studio(); W=[6.8,7.4,6.6,8.6,8.6,6.6,7.4,6.8]; H=[8.6,10.2,9.3,10.6,10.6,9.3,10.2,8.6]; R=19.5; a=-sum(W)/2
    e=link(bpy.data.objects.new('e',None))
    for w,h in zip(W,H):
        t=(a+w/2)/R; a+=w; o=incisor(w*1.06,h,root=False); setm(o,m.enam); o.parent=e; o.rotation_mode='XYZ'; o.rotation_euler=(0,math.pi,t); o.location=(R*math.sin(t),-R*math.cos(t),4.6)
    g=tor((0,0,4.1),R+1.15,2.7,mat('gum','#a9c8ea',.3,coat=.5,sss=.25)); g.scale=(1,1,1.15); g.parent=e
    k=tor((0,0,7.4),R+1.15,.16,m.gold); k.parent=e; e.location=(0,12,0); e.rotation_euler=(math.radians(-7),0,math.radians(-5)); cam((0,-120,-3),(0,0,-1.6),84)
def s_pain():
    m=studio(True); e=bpy.data.objects.new('e',None); link(e); o=setm(molar('full'),tooth()); o.parent=e; place(e,0,0,3.6,12,8,-28)
    for i,(R,r) in enumerate([(5.4,.2),(7.6,.14),(10,.09),(12.6,.06)]): tor((.4,0,-6.2-i*.25),R,r,mat(f'g{i}','#f0c27a',.3,emit=[4,2.4,1.4,.8][i]),(14,6,0))
    l=bpy.data.lights.new('p','POINT'); l.energy=5000; l.color=lin('#ffbf66')[:3]; l.shadow_soft_size=2; q=link(bpy.data.objects.new('p',l)); q.location=(0,-8,-8); C85()
# ---- clinic illustrations: 1 unit = 1 decimetre
def room(wall='#d3e0ee',floor='#efe9de',side=True):
    m=M(); w=mat('wall',wall,.8); box((0,31,15),(90,2,34),w,0); 
    if side: box((-35,0,15),(2,64,34),w,0)
    box((0,0,-1),(90,64,2),mat('fl',floor,.35,coat=.2),0); world('#dfeaf8',.5)
    area((26,-34,40),(0,10,6),16,30000,'#fff0dc'); area((-20,-40,20),(0,10,8),30,5000,'#b8d6ff'); return m
def plant(m,x,y,s=1):
    cyl((x,y,1.7*s),1.5*s,3.4*s,m.navy,r2=1.9*s); random.seed(2)
    for i in range(16):
        a=i*2.4; k=random.uniform(.6,1); rod([(x,y,3.2*s),(x+math.cos(a)*1.2*s*k,y+math.sin(a)*1.2*s*k,7*s),(x+math.cos(a)*4.2*s*k,y+math.sin(a)*4.2*s*k,(9.5+3*k-i*.2)*s)],[.1*s,.5*s,.03*s],m.green)
def pendant(m,x,y,z,r=1.8):
    rod([(x,y,34),(x,y,z)],.08,m.gold); cyl((x,y,z-.6),r,1.8,m.gold,r2=.5); sph((x,y,z-1.4),.95,m.lamp)
def g_exterior():
    m=M(); world('#dfeaf8',.55); box((0,0,-1),(200,120,2),mat('pv','#d9dee6',.7),0); W=mat('wall','#eeeae1',.8)
    box((0,12,40),(200,10,80),W,0); 
    arch(-9,6.9,0,15,25,mat('d','#101D36',.3,coat=.4),1); arch(-9,6.3,0,16.2,25.8,m.gold,.5,None).scale=(1,1,1)
    arch(-9,6.0,0,15.2,25.2,mat('d2','#16294d',.25,coat=.6),.8); box((-9,5.3,9),(.16,.6,18),m.gold,.04); [cyl((-9+s*1.3,4.9,10),.18,4.4,m.gold) for s in(-1,1)]
    box((13,6.6,12.5),(17,1,13),m.gold,.15); box((13,6.2,12.5),(16,1,12),mat('win','#8fb3d9',.08,coat=1),.1); box((13,5.6,12.5),(.25,.5,12),m.gold,.05)
    box((13,3.4,20.4),(20,7,.7),m.navy,.2,(12,0,0)); box((-9,2,.4),(18,8,.9),mat('st','#f6f3ec',.6),.15); box((-9,0,.1),(21,12,.5),mat('st2','#e8e3d8',.6),.15)
    plant(m,3.2,1.5,1.15); plant(m,24.5,1.5,1.15)
    area((-50,-60,50),(0,5,10),14,190000,'#ffe9c9'); area((40,-60,20),(0,5,10),40,14000,'#b8d6ff'); cam((16,-92,17),(2.5,5,12.6),58)
def g_reception():
    m=room(); arch(6,29.8,0,26,27,mat('ar','#1b315a',.6),.8)
    box((3,12,4.8),(30,7,9.6),m.ivory,1.4)
    for i in range(37): cyl((-11.4+i*.8,8.4,4.7),.36,8.8,m.white,b=0,v=24)
    box((3,12,10),(31.6,8.6,.8),m.navy,.3); box((3,12,.3),(30.4,7.4,.6),m.gold,.1)
    [pendant(m,x,12,21) for x in(-6,3,12)]; box((9,27.5,13),(14,3,.5),m.gold,.1); box((9,27.5,18),(14,3,.5),m.gold,.1)
    [cyl((4+i*2.4,27.5,14.6+(i%2)*.4),.8,2.6+(i%2)*.8,[m.ivory,m.ice,m.blue,m.white][i%4]) for i in range(5)]; [sph((6+i*3,27.5,19.2),1,[m.gold,m.white,m.ice][i]) for i in range(3)]
    plant(m,-20,20,1.5); box((-4,11,11.6),(5.6,.4,3.6),m.steel,.15,(-12,0,18)); cam((22,-72,18),(-1,12,11.6),58)
def chair(m,x,y,rz,c):
    e=link(bpy.data.objects.new('ch',None)); P=[box((0,0,4.6),(6.2,6,1.8),c,.8),box((0,2.7,8.2),(6.2,1.7,6.6),c,.8,(-8,0,0))]+[rod([(a*2.4,b*2.2,4),(a*2.8,b*2.6,0)],.2,m.gold) for a in(-1,1) for b in(-1,1)]
    P+=[box((s*3.1,.2,6.6),(1.1,5,1.1),c,.5) for s in(-1,1)]
    for p in P: p.parent=e
    e.location=(x,y,0); e.rotation_euler=(0,0,math.radians(rz))
def g_consult():
    m=room('#e6e0d4','#dfe7f0'); arch(4,29.8,0,30,26,mat('ar','#cfdff0',.7),.8); cyl((3,8,7.2),7.4,.7,m.ivory,b=.2); cyl((3,8,3.6),.7,7,m.gold); cyl((3,8,.3),3.6,.5,m.gold)
    chair(m,-9,8,68,m.navy); chair(m,14.5,10,-70,m.blue); o=setm(molar('full'),tooth()); o.scale=(.3,)*3; o.location=(3.6,8,12.7); cyl((3.6,8,7.9),1.3,.7,m.navy); rod([(3.6,8,8),(3.6,8,10)],.1,m.gold)
    box((-.8,6,7.8),(3.4,4.6,.25),m.white,.06,(0,0,20)); pendant(m,3,8,22,3); plant(m,-22,22,1.5); cam((20,-70,18),(1.0,9,10.6),66)
def g_treat():
    m=room('#cfdded','#eee9df'); arch(3,29.8,0,34,27,mat('ar','#e9f0f8',.7),.8); L=mat('lea','#1f4f8c',.38,coat=.35)
    e=link(bpy.data.objects.new('dc',None)); P=[box((0,0,6.4),(6.4,9.5,1.8),L,.8,(0,0,0)),box((0,8.6,9.2),(6.2,10.5,1.7),L,.8,(33,0,0)),box((0,14.8,13.6),(3.8,3.6,1.4),L,.6,(33,0,0)),box((0,-8.4,5.4),(5.6,9,1.4),L,.65,(12,0,0)),box((0,.5,4.6),(4.4,9,1.6),m.white,.6),cyl((0,1,2.6),1.9,4.6,m.white),box((0,1,.5),(7.6,11,1),m.white,.45)]
    P+=[box((s*4,1.8,8.6),(1.1,6.4,.9),m.white,.4) for s in(-1,1)]
    for p in P: p.parent=e
    e.location=(1,9,0); e.rotation_euler=(0,0,math.radians(-62))
    rod([(19,16,0),(19,16,23),(12,14,25.5),(7,11,21.6)],.42,m.white); cyl((6.6,10.8,20.6),2.5,1.3,m.white,(14,-14,0),r2=1.7); cyl((6.4,10.7,19.9),2.0,.2,m.lamp,(14,-14,0)); cyl((19,16,.5),2.6,1,m.white)
    rod([(-9,18,0),(-9,18,9),(-7,12,11.4)],.36,m.white); box((-6,9.5,11.4),(8,5,.5),m.steel,.2,(0,0,-14)); [rod([(-8+i*1.3,8,11.9),(-8.4+i*1.3,11.2,12)],.18,[m.gold,m.steel][i%2]) for i in range(5)]
    cyl((17,0,5),2.9,1.5,m.navy,b=.5); cyl((17,0,2.4),.4,4.4,m.gold); cyl((17,0,.3),2.7,.4,m.gold); plant(m,-24,23,1.5); cam((20,-74,20),(.5,9,11.6),59)
def g_equip():
    m=M(); world('#dfeaf8',.4); box((0,0,-1),(200,200,2),mat('t','#c9daec',.6),0); box((0,0,.5),(34,21,1),mat('tr','#16294d',.3,coat=.5),.45); box((0,0,1.0),(32,19,.5),mat('tr2','#1d3560',.45),.24)
    e=mirror(m,(-10.5,5.2,2.2),(0,0,180),13,2.3); e.rotation_euler=(math.radians(31),0,math.pi); e.scale=(.64,)*3; e.location=(-10.5,6,2.1)
    def tool(x,tip): 
        rod([(x,-8,2),(x,2.4,2)],.5,m.steel); [tor((x,-6+i*.6,2),.52,.1,m.gold,(90,0,0)) for i in range(8)]; rod([(x,2.2,2)]+[(x+a,b,2+c) for a,b,c in tip],[.34]+[.2]*(len(tip)-1)+[.03],m.steel)
    tool(-5.4,[(0,5,0),(1.2,6.6,.3),(.1,8,.3)]); tool(-1.4,[(0,5,0),(-1.3,6.4,.2),(.6,7.2,.4),(1.3,6,.4)]); 
    for s in(-1,1): rod([(3+s*.1,-8,2),(3+s*1.1,-1,2),(3+s*.6,4,2),(3.6+s*.05,8,2)],[.4,.5,.3,.08],m.steel)
    o=setm(molar('full'),tooth()); o.scale=(.42,)*3; o.rotation_euler=(math.radians(78),0,math.radians(24)); o.location=(10.6,1.6,3.4); cyl((10.4,-5.4,1.9),2.6,1.5,m.glass); sph((9.8,-5.6,2),.75,m.white); sph((11.3,-5,1.9),.6,m.white); sph((10.6,-6.7,1.9),.55,m.gold)
    area((-34,24,44),(0,0,0),12,34000,'#fff0dc'); area((40,-20,26),(0,0,0),20,8000,'#a9d0ff'); cam((3,-46,66),(0,0,.6),66)
def g_portrait():
    m=M(); world('#dfeaf8',.4); box((0,14,20),(120,2,80),mat('w','#1a3059',.75),0); box((0,0,-1),(120,40,2),mat('f','#e9e4d9',.45),0)
    arch(0,12.7,0,27,36,mat('n','#23406f',.7),.6); box((0,8.4,11.3),(17,.9,22),m.gold,.25,(-9,0,0)); box((0,7.95,11.3),(15.4,.9,20.4),m.ivory,.1,(-9,0,0)); box((0,7.6,11.3),(11.8,.7,16.6),mat('c','#d5e2f0',.8),.05,(-9,0,0))
    cyl((12.4,4,2.2),1.9,4.4,m.gold); rod([(12.4,4,4),(12.8,4,9),(14.6,3,14)],[.12,.12,.05],m.green); rod([(12.2,4,4),(11.4,4.4,9),(10.6,5,12.6)],[.12,.12,.05],m.green)
    [sph(p,.75,m.white) for p in((14.6,3,14.2),(10.6,5,12.9),(13.2,3.7,10.6),(11.2,4.3,9.6))]; area((-34,-40,46),(0,6,12),9,60000,'#ffe9cc'); area((40,-30,16),(0,6,12),24,7000,'#8cc0ff'); cam((0,-84,15.5),(0,6,14),66)
S={'consult':s_consult,'clean':s_clean,'fill':s_fill,'root':s_root,'extract':s_extract,'crown':s_crown,'smile':s_smile,'pain':s_pain,'g_exterior':g_exterior,'g_reception':g_reception,'g_consult':g_consult,'g_treat':g_treat,'g_equip':g_equip,'g_portrait':g_portrait}
if __name__=='__main__':
    q=float(sys.argv[1]); spp=int(sys.argv[2]); import os
    for n in sys.argv[3:]:
        g=n.startswith('g_') and n!='g_portrait'; w,h=(1500,1000) if g else (1000,1250)
        reset(int(w*q),int(h*q),spp,False)
        try: S[n](); render(f'{os.getcwd()}/{"f_" if q>=.7 else "p_"}{n}.png')
        except Exception as x: import traceback; traceback.print_exc()
