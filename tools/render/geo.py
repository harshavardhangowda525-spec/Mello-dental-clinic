import numpy as np, bpy, math
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter
def smax(a,b,k): return np.logaddexp(a*k,b*k)/k
def smin(a,b,k): return -smax(-a,-b,k)
def grid(lo,hi,s):
    ax=[np.arange(l,h,s) for l,h in zip(lo,hi)]
    return np.meshgrid(*ax,indexing='ij')
CUSPS=[(-2.7,-2.9,7.5),(-2.6,2.9,7.9),(0.9,-3.2,7.3),(2.4,2.8,7.7),(4.0,-1.3,6.7)]
def occl(X,Y):
    h=None
    for cx,cy,cz in CUSPS:
        dx,dy=X-cx,Y-cy
        # triangular ridge: the slope is gentler toward the middle of the crown
        L=math.hypot(cx,cy); ux,uy=-cx/L,-cy/L
        al=dx*ux+dy*uy; pe=-dx*uy+dy*ux
        d=np.sqrt((al*.82)**2+(pe*1.12)**2+1.25)
        c=cz+.95-.78*d
        h=c if h is None else smax(h,c,3.4)
    rim=((np.abs(X)/5.0)**3+(np.abs(Y)/4.7)**3)
    h=smax(h,5.7-1.2*np.abs(rim-1),2.5)   # marginal ridges
    h=h-.16*np.exp(-(Y+.15*np.sin(X*1.4))**2/.05)*(np.abs(X)<3.6)
    return h
def pc(z,xs,ys):
    from scipy.interpolate import PchipInterpolator as P
    zz=np.clip(z,xs[0],xs[-1]); u=np.linspace(xs[0],xs[-1],600); return np.interp(zz,u,P(xs,ys)(u))
def crown(X,Y,Z,shr=0.):
    zz=np.clip(Z,-2,9)
    a=pc(zz,[-2,0,1.5,3.6,5.5,7,9],[4.3,4.65,5.25,5.65,5.35,4.7,3.9])
    b=pc(zz,[-2,0,1.5,3.2,5.5,7,9],[4.0,4.35,4.95,5.2,4.75,4.0,3.2])
    ang=np.arctan2(Y,X)
    g=.34*np.exp(-((X+.8)/.75)**2)*(Y<0)+.26*np.exp(-((X-2.9)/.6)**2)*(Y<0)+.26*np.exp(-((X)/.7)**2)*(Y>0)
    g=g*np.clip((Z-1.6)/3,0,1)
    r=(np.abs(X/a)**2.7+np.abs(Y/b)**2.7)**(1/2.7)
    side=(r-1)*4.9+g+shr
    top=(Z-occl(X,Y))*.8+shr
    return smax(smax(side,top,3.2),-(Z+1.2),4)
def roots(X,Y,Z,shr=0.):
    out=None
    for cz,cx,cy,A,B,end in [
      ([-14,-10,-5,0,2],[-1.5,-2.6,-3.0,-2.2,-1.9],[.2,.1,0,0,0],[.75,1.35,1.75,2.35,2.4],[1.1,2.4,3.5,4.15,4.2],-13.6),
      ([-13,-9,-5,0,2],[4.1,3.5,3.0,2.2,1.9],[-.1,0,0,0,0],[.75,1.4,1.75,2.35,2.4],[1.0,2.1,3.0,3.95,4.0],-12.6)]:
        z=Z
        from scipy.interpolate import PchipInterpolator as P
        zc=np.clip(z,cz[0],cz[-1]); u=np.unique(zc)
        f=lambda v:np.interp(zc,u,P(cz,v)(u))
        x0,y0,a,b=f(cx),f(cy),f(A),f(B)
        t=np.clip((z-end)/2.6,0.0,1); t=np.sqrt(np.clip(1-(1-t)**2,1e-3,1)); a,b=a*t,b*t
        r=np.sqrt(((X-x0)/a)**2+((Y-y0)/b)**2)
        d=(r-1)*np.minimum(a,b)+shr+.28*np.exp(-((Y-y0)/(b*.33))**2)*np.clip(-z/4,0,1)*np.clip((z-end)/5,0,1)
        d=np.maximum(d,z-1.5)
        out=d if out is None else smin(out,d,3.0)
    return out
def mesh(f,lo,s,name,sm=1.0):
    f=gaussian_filter(f.astype(np.float32),sm)
    v,fa,_,_=marching_cubes(f,0,spacing=(s,)*3); v+=np.array(lo)
    m=bpy.data.meshes.new(name); m.from_pydata(v.tolist(),[],fa[:,::-1].tolist()); m.update()
    m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    o=bpy.data.objects.new(name,m); bpy.context.collection.objects.link(o); return o
def molar(kind='full',s=.13):
    lo=(-7,-6.5,-15); X,Y,Z=grid(lo,(7,6.5,10),s)
    if kind=='full': f=smin(crown(X,Y,Z),roots(X,Y,Z),2.6)
    elif kind=='cavity':
        f=smin(crown(X,Y,Z),roots(X,Y,Z),2.6)
        f=smax(f,-cav(X,Y,Z),6)
    elif kind=='inlay':
        f=smax(crown(X,Y,Z)+.02,cav(X,Y,Z)+.1,8)
    elif kind=='crown':   # hollow porcelain crown
        f=smax(smax(crown(X,Y,Z),-(Z-.4),5),-prep(X,Y,Z,-.12),6)
    elif kind=='prep': f=smin(prep(X,Y,Z),roots(X,Y,Z),2.4)
    elif kind=='solidcrown': f=smax(crown(X,Y,Z),-(Z+.6),4)
    return mesh(f,lo,s,kind)
def cav(X,Y,Z):
    p=np.minimum(np.hypot((X)/3.3,(Y)/1.25)-1,np.hypot((X+.9)/1.2,(Y)/2.5)-1)
    p=np.minimum(p,np.hypot((X-2)/1.1,(Y)/2.1)-1)*1.3
    return smax(p,-(Z-4.1),6)
def prep(X,Y,Z,g=0.):
    a=pc(Z,[0,.6,.9,5.2],[4.6,4.5,3.95,3.3]);b=pc(Z,[0,.6,.9,5.2],[4.3,4.2,3.65,2.9])
    r=(np.abs(X/a)**2.5+np.abs(Y/b)**2.5)**(1/2.5)
    return smax(smax((r-1)*3.6,Z-(4.7+.25*(occl(X,Y)-6)),4),-(Z+1),4)+g
def tube(pts,rad,name):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'; c.bevel_depth=1; c.bevel_resolution=8; c.resolution_u=16
    sp=c.splines.new('NURBS'); sp.points.add(len(pts)-1)
    for p,(co,r) in zip(sp.points,zip(pts,rad)): p.co=(*co,1); p.radius=r
    sp.use_endpoint_u=True; sp.order_u=3; c.use_fill_caps=True
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o); return o
def canals():
    L=[]
    for y in(-1.7,1.7): L.append(tube([(-1.6,y*.7,2.2),(-2.6,y,-1),(-2.9,y*.9,-6),(-2.4,y*.5,-10),(-1.7,y*.2,-12.8)],[.75,.5,.38,.28,.1],'canal'))
    L.append(tube([(1.7,0,2.2),(2.5,0,-1),(3.1,0,-6),(3.6,0,-9.5),(4.0,0,-11.9)],[.95,.65,.46,.32,.1],'canal'))
    lo=(-5,-4,0);X,Y,Z=grid(lo,(5,4,6),.12)
    r=(np.abs(X/2.7)**2.6+np.abs(Y/2.2)**2.6+np.abs((Z-2.6)/1.05)**2.6)**(1/2.6)
    L.append(mesh(r-1-.12*np.exp(-0*X),lo,.12,'pulp')); return L
def incisor(w=8.5,h=10.5,s=.13,root=True):
    lo=(-6,-5,-13);X,Y,Z=grid(lo,(6,5,12.5),s)
    a=pc(Z,[-2,0,4,8,h],[w*.33,w*.36,w*.46,w*.5,w*.485]);b=pc(Z,[-2,0,2,6,h],[3,3.1,3.0,1.7,.55])
    yc=pc(Z,[-2,0,3,h],[0,0,-.35,.35])
    lob=.12*np.cos(X/w*6.283*1.5)*np.clip((Z-3)/6,0,1)
    r=(np.abs(X/a)**2.8+np.abs((Y-yc+lob)/b)**2.1)**(1/2.4)
    ed=Z-(h-.012*X**2-.0006*X**4)
    f=smax((r-1)*np.minimum(a,b*1.4),ed,3.5); f=smax(f,-(Z+1),4)
    if root:
        t=np.clip((Z+12)/12,0.01,1)**.6; R=np.hypot(X/(w*.34*t),Y/(3.0*t))
        rf=np.maximum((R-1)*2.6*t,np.maximum(Z-1,-(Z+12))); f=smin(f,rf,2.6)
    return mesh(f,lo,s,'incisor',.9)
