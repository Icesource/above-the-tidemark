from kit import *
air=collection('07    ·    云海   /   Air masses')
high=collection('积云   /   Sunlit cumuli',air)
low=collection('峰雾   /   Orographic cloud',air)
def screen(x,y,d):
    tilt=radians(7.5);l=25.5/36
    r=((.539-y)*.5/l+tan(tilt))/(1-(.539-y)*.5/l*tan(tilt))
    return V(((x-.5)*d*(cos(tilt)+r*sin(tilt))/l,d,d*r))
def gas(name,scale,opacity,density,emission,shade,color,warp=.45):
    mat=bpy.data.materials.new(name);mat.use_nodes=True
    g=Graph(mat.node_tree)
    uvw=g.node('TexCoord').outputs['Generated']
    co=g.geom()
    local=g.node('VectorMath',inputs={0:uvw,1:(.5,.5,.5)},operation='SUBTRACT').outputs[0]
    dist=g.node('VectorMath',inputs={0:local},operation='LENGTH').outputs['Value']
    turbulent=g.noise(g.scale(co,(1,1,1.23)),scale*.81,7,.64,warp)
    detail=g.noise(co,scale*7,4,.63,.24)
    blend=g.add(g.mul(turbulent,.78),g.mul(detail,.22))
    dens=g.rng(g.sub(blend,g.mul(dist,.62)),density-.031,density+.093,0,opacity)
    side=g.node('VectorMath',inputs={0:local,1:(.91,-.14,.6)},operation='DOT_PRODUCT').outputs['Value']
    glow=g.rng(g.add(side,g.mul(blend,.46)),.174,.59)
    col=g.ramp(glow,[(0,shade),(1,color)])
    vol=g.node('VolumePrincipled',inputs={'Density':dens,'Color':(.98,.984,.997),'Density Attribute':'','Color Attribute':'','Anisotropy':.23,
      'Emission Strength':g.mul(dens,emission),'Emission Color':col})
    out=g.node('OutputMaterial',inputs={'Volume':vol.outputs[0]});g.layout(out)
    mat.cycles.volume_step_rate=1.6
    mat.cycles.emission_sampling='NONE'
    return mat
def billow(name,c,p,axes,mat,rot=(0,0,0)):
    b=Batch(mat);b.box((0,0,0),(2,2,2))
    o=b.finish(name,c,loc=p)
    o.scale=axes;o.rotation_euler=rot
    o.display_type='WIRE'
    o.visible_shadow=on('CLOUDSHADOW')
    o.visible_diffuse=False
def weather():
    scene.cycles.volume_max_steps=236 if S<16 else 410
    scene.cycles.volume_step_rate=1.2
    cumulus=gas('Sunlit cotton   /   卷积云',.00192,.0087,.441,.59,(.147,.303,.616),(4.35,2.54,1.38),.44)
    upper=gas('Cirrocumulus   /   高积云',.00256,.0043,.472,.52,(.27,.42,.777),(3.4,1.91,1.18),.64)
    gauze=gas('Advection mist   /   雪山水汽',.00495,.00476,.434,.66,(.24,.39,.69),(2.98,1.86,.89),.37)
    for i,(u,v,d,w,h,beta,kind) in enumerate([
        (.953,.186,9350,1900,1060,-.34,0),(.848,.223,10200,1430,1240,-.45,0),
        (.892,.048,11200,4390,1690,-.38,1),(.761,.204,10400,2540,1170,-.48,1),
        (.732,.356,10420,2480,606,-.29,1),(.615,.573,10240,1910,949,-.12,0),
        (.482,.608,11100,1780,955,.14,0),(.267,.476,6720,1540,569,.28,1),
        (.096,.083,6800,1073,1044,.41,0),(.18,.065,8400,2840,1290,.51,1),
        (.152,.348,7700,1640,669,.37,0),(.304,.285,8610,1590,596,.44,1)]):
        billow('High bank %02d'%i,high,screen(u,v,d),(w,h*1.3,h),upper if kind else cumulus,(0,beta,0))
    for j,(u,v,d,w,h,beta) in enumerate([
        (.884,.388,4230,957,444,-.23),(.905,.327,4510,772,410,-.54),
        (.807,.459,4420,654,206,-.17),(.332,.616,3320,549,142,.15),
        (.564,.698,3730,664,152,-.03),(.664,.684,2200,465,108,-.07)]):
        billow('Alpine %02d'%j,low,screen(u,v,d),(w,h*1.64,h),gauze,(0,beta,0))
    log('Clouds')

def rays():
    """Local scattering in sunlit banks. Each volume follows the sun direction."""
    from light import SUN
    mat=bpy.data.materials.new('Spindrift   /   吹雪与光');mat.use_nodes=True
    g=Graph(mat.node_tree)
    uvw=g.node('TexCoord').outputs['Generated']
    offset=g.node('VectorMath',inputs={0:uvw,1:(.5,.5,.5)},operation='SUBTRACT').outputs[0]
    x,y,z=g.xyz(offset)
    dist=g.node('VectorMath',inputs={0:offset},operation='LENGTH').outputs['Value']
    t=g.rng(dist,.485,.053)
    value=g.mul(t,t)
    layer=g.noise(g.scale(offset,(1,1,6)),2.14,4,.55)
    strength=g.mul(value,g.rng(layer,.27,.68,.39,1.34))
    dens=g.mul(strength,float(env.get('RAYS','.00046')))
    vol=g.node('VolumePrincipled',inputs={'Density':dens,'Color':(1,.943,.812),'Density Attribute':'','Color Attribute':'','Anisotropy':.23,
      'Emission Strength':g.mul(dens,1.14),'Emission Color':(1.0,.803,.532)})
    out=g.node('OutputMaterial',inputs={'Volume':vol.outputs[0]});g.layout(out)
    mat.cycles.volume_step_rate=3.0
    mat.cycles.emission_sampling='NONE'
    rot=(0,-asin(SUN.z),atan2(SUN.y,SUN.x))
    for j,(u,v,d,w,l,z) in enumerate([
        (.856,.441,3880,1441,392,251),(.855,.486,3880,1450,211,61),
        (.743,.627,2320,1444,221,96),(.72,.683,1887,1179,183,45),
        (.28,.57,1325,647,133,109),(.471,.747,1540,852,130,81)
    ]):
        billow('Spindrift %02d'%j,low,screen(u,v,d),(w,l,z),mat,rot)
def inversion():
    # Luminous pockets of glacial mist at the waterline
    mat=bpy.data.materials.new('Low mist   /   逆温');mat.use_nodes=True
    g=Graph(mat.node_tree)
    uvw=g.node('TexCoord').outputs['Generated']
    o=g.node('VectorMath',inputs={0:uvw,1:(.5,.5,.5)},operation='SUBTRACT').outputs[0]
    dist=g.node('VectorMath',inputs={0:o},operation='LENGTH').outputs['Value']
    blend=g.noise(g.scale(g.geom(),(1,1,2.1)),.0043,5,.67,.21)
    f=g.rng(g.sub(blend,dist),.116,.545)
    dens=g.mul(g.mul(f,f),float(env.get('LAKEMIST','.00049')))
    vol=g.node('VolumePrincipled',inputs={'Density':dens,'Color':(.69,.87,.94),'Density Attribute':'','Color Attribute':'','Anisotropy':.27,
      'Emission Strength':g.mul(dens,.75),'Emission Color':(.487,.821,1)})
    out=g.node('OutputMaterial',inputs={'Volume':vol.outputs[0]});g.layout(out)
    mat.cycles.volume_step_rate=2.7
    mat.cycles.emission_sampling='NONE'
    for i,(p,sz) in enumerate([((489,2287,44),(832,526,231)),((-172,1503,47),(620,347,146)),((132,1141,-61),(653,340,86))]):
        billow('湖风 %02d'%i,low,p,sz,mat)
