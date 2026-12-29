import sys; sys.path.insert(0,'.')
from geo import *; from st import *
def scene(w,spp):
    s=reset(w,int(w*1.2),spp); o=setm(molar(),tooth()); o.location=(-.3,0,2.4)
    p=bpy.data.objects.new('p',None); bpy.context.collection.objects.link(p); o.parent=p; p.rotation_mode='XYZ'
    stage_lights(); cam((0,-88,17),(0,0,0),119); return s,p
import os
if __name__=='__main__':
    w,spp,pre,step=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],float(sys.argv[4]); s,p=scene(w,spp)
    for i in range(int(sys.argv[5]),int(sys.argv[6])):
        f=f'{os.getcwd()}/{pre}{i:02d}.png'
        if os.path.exists(f): continue
        p.rotation_euler=(math.radians(16),math.radians(10),math.radians(-28+i*step)); render(f)
