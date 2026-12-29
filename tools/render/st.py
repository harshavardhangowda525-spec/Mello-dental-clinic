import bpy, math
from mathutils import Vector
def lin(h): 
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def reset(w,h,spp=64,alpha=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    c.use_adaptive_sampling=True; c.adaptive_threshold=.05; c.max_bounces=10; c.transmission_bounces=8
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.film_transparent=alpha
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA' if alpha else 'RGB'
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'
    s.world=bpy.data.worlds.new('w'); s.world.use_nodes=True; return s
def world(col,st):
    b=bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value=lin(col); b.inputs[1].default_value=st
def mat(name,col,rough=.4,metal=0,coat=0,sss=0,trans=0,ior=1.5,emit=0,alpha=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; i=b.inputs
    i['Base Color'].default_value=lin(col); i['Roughness'].default_value=rough; i['Metallic'].default_value=metal
    i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=.06
    i['Subsurface Weight'].default_value=sss; i['Subsurface Radius'].default_value=(1.0,.75,.55); i['Subsurface Scale'].default_value=1.1
    i['Transmission Weight'].default_value=trans; i['IOR'].default_value=ior; i['Alpha'].default_value=alpha
    if emit: i['Emission Color'].default_value=lin(col); i['Emission Strength'].default_value=emit
    return m
def tooth(name='tooth',lo=-1.2,hi=1.0,crown='#f3efe6',root='#e2cfb0',ax=2):
    m=mat(name,crown,.22,coat=.55,sss=.35); nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']
    tc=N.new('ShaderNodeTexCoord'); sx=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'],sx.inputs[0])
    nz=N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=.35; L.new(tc.outputs['Object'],nz.inputs[0])
    ad=N.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; L.new(nz.outputs[0],ad.inputs[0]); ad.inputs[1].default_value=1.2; L.new(sx.outputs[ax],ad.inputs[2])
    mr=N.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHSTEP'; mr.inputs[1].default_value=lo+.6; mr.inputs[2].default_value=hi+.6; L.new(ad.outputs[0],mr.inputs[0])
    mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.inputs[6].default_value=lin(root); mx.inputs[7].default_value=lin(crown); L.new(mr.outputs[0],mx.inputs[0]); L.new(mx.outputs[2],b.inputs['Base Color'])
    r=N.new('ShaderNodeMapRange'); r.inputs[3].default_value=.48; r.inputs[4].default_value=.2; L.new(mr.outputs[0],r.inputs[0]); L.new(r.outputs[0],b.inputs['Roughness'])
    c=N.new('ShaderNodeMath'); c.operation='MULTIPLY'; c.inputs[1].default_value=.55; L.new(mr.outputs[0],c.inputs[0]); L.new(c.outputs[0],b.inputs['Coat Weight'])
    n2=N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=1.1; n2.inputs['Detail'].default_value=5; L.new(tc.outputs['Object'],n2.inputs[0])
    bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.1; bp.inputs['Distance'].default_value=.3; L.new(n2.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    return m
def area(loc,tgt,size,pw,col='#ffffff',sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=pw; l.color=lin(col)[:3]; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); return o
def cam(loc,tgt,lens=85,dof=None,f=2.8):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.clip_end=2000; o=bpy.data.objects.new('c',c); o.location=loc
    o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); bpy.context.scene.camera=o
    if dof: c.dof.use_dof=True; c.dof.focus_distance=dof; c.dof.aperture_fstop=f
    return o
def setm(o,m): o.data.materials.clear(); o.data.materials.append(m); return o
def render(p): bpy.context.scene.render.filepath=p; bpy.ops.render.render(write_still=True)
def stage_lights():
    world('#6f9ad6',.13)
    area((-30,-34,40),(0,0,-1),22,27000,'#fff1dd')
    area((42,14,16),(0,0,-3),12,46000,'#7db8ff',40)
    area((-38,26,6),(0,0,-4),10,26000,'#4a90f0',40)
    area((14,-30,-30),(0,0,-6),18,4200,'#e6c48e')
