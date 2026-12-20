"""Run with Blender --background --factory-startup --python tools/workshop.py"""
import bpy,math,os,struct,json
from math import pi,sin,cos
from mathutils import Vector
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
ink='101122'; indigo='232944'; black='080915'; raven='151a2b'; blue='455074'
gold='d6a250';hi='fae0a2'; antique='876338';wood='482323';red='891f38';cream='efe3c8';gray='858698'
M={}; meshes={}
def start(n):
 global name,geom
 name=n;geom={}
def obj(c,o=None,smooth=True):
 o=o or bpy.context.object
 if c not in M:
  m=bpy.data.materials.new(c);m.diffuse_color=[(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1];m.roughness=.48;m.metallic=.55 if c in (gold,hi,antique) else 0;M[c]=m
 o.data.materials.append(M[c])
 for p in o.data.polygons:p.use_smooth=smooth
 geom.setdefault(c,[]).append(o)
 return o
# Y up, Z toward viewer
def v(x,y,z):return Vector((x,-z,y))
def oval(c,x,y,z,a,b,d,ang=0,turn=0,res=16):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=res,ring_count=max(6,res//2),location=v(x,y,z))
 o=obj(c);o.scale=(a,d,b);o.rotation_euler=(turn,ang,0);return o
def box(c,x,y,z,a,b,d,ang=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=v(x,y,z))
 o=obj(c,smooth=False);o.scale=(a,d,b);o.rotation_euler.y=ang;return o
def line(c,A,B,r,t=None,n=12):
 a=v(*A);b=v(*B);q=b-a
 bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if t==None else t,depth=q.length,location=(a+b)*.5)
 o=obj(c);o.rotation_euler=q.to_track_quat('Z','Y').to_euler();return o
def hoop(c,x,y,z,R,r=0.01,flat=False):
 bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=32,minor_segments=6,location=v(x,y,z),rotation=(0 if flat else pi/2,0,0));obj(c)
def lathe(c,L,x=0,z=0,n=32,fold=0):
 verts=[];faces=[]
 for j,(y,r) in enumerate(L):
  for i in range(n):
   a=2*pi*i/n;u=r*(1+fold*cos(10*a));verts.append(v(x+u*cos(a),y,z+u*sin(a)))
   if j:
    k=j*n+i;l=j*n+(i+1)%n;faces.append((k-n,k,l,l-n))
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
 o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);obj(c,o)
def done():
 # group geometry by material. Store normals and indexed positions in local coordinates.
 V=[];N=[];C=[];F=[]
 co=bpy.data.collections.new(name);bpy.context.scene.collection.children.link(co)
 bpy.context.view_layer.update()
 for c,obs in geom.items():
  col=tuple(int(c[i:i+2],16) for i in (0,2,4))
  for o in obs:
   m=o.data;m.calc_loop_triangles();mat=o.matrix_world.copy();nm=mat.to_3x3().inverted().transposed();offset=len(V)
   for a in m.vertices:
    p=mat@a.co;q=(nm@a.normal).normalized();V.append((p.x,p.z,-p.y));N.append((q.x,q.z,-q.y));C.append(col)
   for tri in m.loop_triangles:F.extend([offset+i for i in tri.vertices])
   for cl in list(o.users_collection):cl.objects.unlink(o)
   co.objects.link(o);o.name=name+' • '+c
   o.location+=v(len(meshes)%5*3,0,-(len(meshes)//5)*4)
 meshes[name]=(V,N,C,F)
start('bird')
oval(raven,0,.34,0,.16,.284,.15,.61,res=24)
oval(ink,.09,.45,0,.134,.20,.13,.51)
for i in range(-3,4):
 oval(ink if i%2 else raven,-.29,.188,i*.027,.25,.021,.031,-.42+i*.012)
for s in [-1,1]:
 for i in range(9):
  oval([ink,raven,indigo][i%3],-.117+i*.013,.344+i*.009,s*(.102+i*.006),.253-i*.012,.028,.023,-.58+i*.057)
 for j in range(3):
  for i in range(4):
   oval([indigo,raven,ink][(i+j)%3],-.11+i*.055,.38+i*.018+j*.027,s*(.147-j*.015),.065,.021,.018,-.51,res=10)
 line(black,(-.03,.23,.069*s),(-.075,.105,s*.077),.028,.018);line(ink,(-.075,.105,s*.077),(.002,.033,s*.088),.016,.011)
 for i in [-1,0,1]:
  line(black,(0,.03,s*.085),(.105,.012,s*.088+i*.036),.011,.006)
  line(black,(.105,.012,s*.088+i*.036),(.115,-.011,s*.088+i*.036),.006,.001)
for i in range(7):oval(ink,.199,.429,(i-3)*.025,.021,.071,.026,-.22)
done()
start('beak')
oval(raven,0,0,0,.142,.124,.118,res=24)
oval(indigo,.03,.062,0,.113,.059,.10)
line(ink,(.081,.009,0),(.238,-.003,0),.061,.026,16)
line(raven,(.202,.007,0),(.282,-.04,0),.035,.002)
line(black,(.096,-.032,0),(.267,-.041,0),.035,.002)
for s in [-1,1]:
 oval(blue,.047,.021,.108*s,.031,.029,.009)
 oval(black,.048,.022,.114*s,.024,.024,.011)
 oval(cream,.055,.029,.124*s,.006,.006,.003)
 oval(blue,.16,.033,.018*s,.032,.004,.006,.16)
done()
start('sconce')
lathe(antique,[(-.39,0),(-.31,.033),(-.28,.03),(-.14,.082),(-.11,.055),(-.1,.117),(-.063,.145),(-.05,0)])
lathe(cream,[(-.06,.052),(.16,.051),(.158,0)])
for y,r in [(-.05,.145),(-.23,.056),(-.32,.034)]:hoop(gold,0,y,0,r,.009,True)
line(ink,(0,.155,0),(0,.201,0),.007)
line(antique,(0,-.26,0),(0,-.18,-.18),.022)
done()
start('knocker')
oval(antique,0,.026,0,.112,.157,.039)
hoop(gold,0,0,.073,.102,.018)
oval(hi,0,.108,.045,.054,.038,.052)
oval(gold,0,-.101,.07,.036,.034,.031)
for i in range(12):
 a=i*pi/6;oval(hi,.094*cos(a),.028+.139*sin(a),.019,.009,.01,.009,res=8)
done()
start('lamp')
lathe(antique,[(-.03,.001),(-.01,.126),(.02,.14),(.04,.105),(.074,.09),(.078,.01),(.29,.016),(.3,.142),(.318,.14),(.378,.058),(.414,.05),(.432,.002)],n=8)
for i in range(8):
 a=i*pi/4;line(gold,(.097*cos(a),.06,.097*sin(a)),(.118*cos(a),.3,.118*sin(a)),.008)
for y,r in [(.03,.121),(.292,.141),(.36,.085)]:hoop(gold,0,y,0,r,.008,True)
hoop(hi,0,.46,0,.048,.008);done()
start('bell')
lathe(gold,[(0,.29),(.018,.31),(.035,.30),(.053,.259),(.12,.222),(.28,.177),(.4,.167),(.43,.145),(.45,.095),(.46,.03),(.46,0)],n=48)
for y,r in [(.019,.3),(.067,.252),(.296,.18),(.362,.172),(.405,.162)]:hoop(hi,0,y,0,r,.008,True)
hoop(antique,0,.48,0,.049,.017);oval(antique,0,-.027,0,.058,.065,.058)
for i in range(16):oval(antique,.187*cos(i*pi/8),.238,.187*sin(i*pi/8),.012,.032,.012,res=8)
done()
start('mask')
oval(ink,0,.04,0,.137,.169,.133)
oval(cream,0,.002,.075,.109,.144,.077)
for s in [-1,1]:
 oval(gold,s*.061,.037,.127,.074,.043,.024,-s*.21)
 oval(black,s*.052,.031,.147,.039,.016,.009,-s*.22)
 oval(hi,s*.052,.032,.156,.005,.006,.004)
 oval(gold,s*.099,.114,.074,.017,.101,.039,s*.42)
oval(cream,0,.011,.149,.015,.043,.016)
oval(red,0,-.064,.145,.028,.005,.003)
oval(gold,0,.088,.127,.016,.024,.012);done()
for k in [0,1]:
 start('gown'+str(k))
 c=[red,indigo][k]
 lathe(c,[(0,.407 if not k else .241),(.031,.395 if not k else .236),(.46,.317 if not k else .20),(.936,.16),(1.04,.133),(1.25,.195),(1.323,.213),(1.365,.087),(1.42,.067)],n=48,fold=.045)
 for y,r in [(.04,.402 if not k else .24),(1.03,.147),(1.35,.147)]:hoop(gold,0,y,0,r,.014,True)
 for s in [-1,1]:
  oval(c,s*.213,1.241,0,.091,.133,.112,.16*s)
  line(c,(s*.245,1.27,0),(s*.33,1.033,.076),.073,.052)
  line(c,(s*.33,1.033,.076),(s*.114,1.108,.247),.061,.046)
  oval(cream,s*.081,1.107,.25,.067,.031,.039)
  for i in range(7):oval(cream,s*(.025*i),1.39-.009*i,.093,.03,.049,.068,.36*s,res=10)
 for i in range(4):oval(gold,0,1.115+i*.049,.163+i*.014,.012,.012,.012)
 done()
start('cat')
oval(ink,0,.276,0,.115,.213,.136,turn=.39)
oval(black,0,.16,-.091,.168,.16,.176)
for s in [-1,1]:
 oval(ink,s*.057,.164,.104,.044,.157,.048)
 oval(black,s*.063,.034,.14,.051,.033,.069)
oval(ink,0,.51,.122,.146,.127,.118)
for s in [-1,1]:
 line(ink,(s*.086,.557,.108),(s*.112,.705,.117),.067,.001)
 oval(hi,s*.061,.523,.225,.034,.018,.008,-s*.19)
 oval(black,s*.063,.522,.232,.005,.018,.005)
 for j in range(3):line(gray,(s*.034,.47,.23),(s*.187,.442+j*.023,.264),.002,.0003)
oval(gray,0,.484,.241,.015,.009,.006);done()
start('hand')
line(ink,(0,0,.54),(0,0,.088),.122,.082,24)
line(cream,(0,0,.103),(0,0,.026),.087,.068,20)
for i in range(20):line(cream,(.068*sin(i*.314),.068*cos(i*.314),.031),(.065*sin(i*.314),.065*cos(i*.314),.006+.014*sin(i*5)),.008,.002)
skin='c99676';oval(skin,0,0,-.049,.052,.029,.088)
for i in range(4):
 x=(i-1.5)*.023;d=-.183+.009*(i-1)**2
 line(skin,(x,.003,-.094),(x,.018,d),.015,.012)
 line(skin,(x,.018,d),(x,-.026,d-.023),.012,.009)
 oval(skin,x,.017,d,.013,.013,.015)
 if i<2: oval(ink,x,.03,d+.006,.008,.003,.014)
line(skin,(-.033,-.009,-.028),(-.079,-.014,-.117),.021,.016)
oval(ink,.01,.028,-.074,.009,.002,.004);done()
start('cloak')
lathe(ink,[(0,.437),(.42,.362),(1,.253),(1.42,.32),(1.51,.25),(1.62,.078)],n=48,fold=.092)
oval(ink,0,1.695,.01,.18,.218,.182)
oval(black,0,1.68,.121,.134,.177,.094)
for i in [-1,1]:line(ink,(i*.242,1.42,0),(i*.4,.978,.23),.091,.116)
done()
start('pillar')
lathe(gray,[(0,.183),(.09,.183),(.11,.15),(.152,.149),(.182,.127),(.224,.153),(.26,.112),(2.1,.112),(2.13,.143),(2.19,.135),(2.31,.191),(2.4,.192)],n=24,fold=.037)
for y,r in [(.11,.153),(.26,.134),(2.1,.132),(2.247,.167)]:hoop(gold,0,y,0,r,.013,True)
done()
with open(root+'/assets/props.bin','wb') as out:
 for name,(V,N,C,F) in meshes.items():
  out.write(struct.pack('<16sII',name.encode(),len(V),len(F)))
  for p,q,c in zip(V,N,C):out.write(struct.pack('<hhhbbbBBB',*[round(a*8000) for a in p],*[round(a*127) for a in q],*c))
  out.write(struct.pack('<%dH'%len(F),*F))
  print(name,len(V),len(F))
bpy.ops.wm.save_as_mainfile(filepath=root+'/models/Midnight.blend',compress=True)
